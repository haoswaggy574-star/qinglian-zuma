(()=>{function mh(r){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,2);r.width=e*i,r.height=t*i;let n=r.getContext("2d");n.scale(i,i);let s=873,a=()=>(s=s*16807%2147483647)/2147483647,o=e/t<1.17,l=o?t*.425:t*.73,c=o?e*.68:e*.755,h=Math.min(e/(o?610:1090),t/(o?990:560));function d(y,x){n.fillStyle=x,n.fill(new Path2D(y))}function u(y,x,E,M,R){n.fillStyle=R,n.beginPath(),n.ellipse(y,x,E,M,0,0,Math.PI*2),n.fill()}function p(y,x,E,M){let R=n.createLinearGradient(0,y,0,x);return R.addColorStop(0,E),R.addColorStop(1,M),R}n.fillStyle=p(0,l,"#e1ddc9","#faf4e1"),n.fillRect(0,0,e,t),u(c-116*h,l-245*h,53*h,53*h,"#b65539");for(let y=0;y<4;y++){let x=["#6f877b70","#53726999","#30544eb3","#153e39dd"][y];n.beginPath(),n.moveTo(0,l);let E=0;for(let M=0;M<e+2;M++){let R=(M-c)/h;E=E*.89+a()*3-1.42;let D=(125+55*Math.sin(.012*R+y*2)+28*Math.sin(.04*R+y)+9*Math.sin(.104*R)+4*Math.cos(.31*R))*(1-y*.18)+Math.max(0,R)*.42+72-36*y+E;n.lineTo(M,l-D*h)}n.lineTo(e,l),n.fillStyle=p(l-(260-y*48)*h,l,x,"#b5c5b800"),n.fill()}n.fillStyle=p(l,t,"#c7d2c3","#75998e"),n.fillRect(0,l,e,t-l);for(let y=0;y<650;y++)n.fillStyle=y%3?"#fff9de44":"#234f4422",n.fillRect(e*a(),l+a()*(t-l),h*(3+55*a()),a()*1.3);n.save(),n.translate(c,l),n.scale(h,h);let m="#153934";function g(y,x,E){n.save(),n.translate(y,x),n.scale(E,E),d("M-7 0Q15 -51 -2 -92L-13 -145Q-7 -95 1 -82Q-3 -38 -19 0Z",m);for(let M=0;M<10;M++){let R=(M%2?1:-1)*(65-M*5),C=-62-M*10;d("M0 "+(C+29)+" Q"+R+" "+(C+16)+" "+R+" "+C+" Q"+R+" "+(C+11)+" 0 "+(C+22),m);for(let D=0;D<150;D++){let k=(a()-.5)*(75-M*3);u(R+k,C+k*k*.009-16*a(),a()*6+1,a()*3+1,D%3?"#153934bf":"#2c5146a1")}}n.restore()}function f(){d("M-83 -92Q-48 -77 -4 -122L0 -143L4 -122Q50 -76 83 -92L66 -76Q0 -64 -66 -76Z",m),n.fillStyle=m;for(let y of[-52,-34,29,47])n.fillRect(y,-78,5,64);for(let y of[-71,-68,-35,-22,-19])n.fillRect(-60,y,120,2);for(let y=-54;y<55;y+=8)n.fillRect(y,-35,1.5,15);for(let y of[-63,63])u(y,-64,4,7,"#ad462b");d("M-70 -20H70L83 -7H-83Z",m)}function v(){for(let y=0;y<250;y++){let x=a()*390-105;u(x,-a()*(x>70?36:14),a()*27,a()*8,m)}g(130,-12,1.38),g(-88,-5,.5),f(),d("M-89 -10 Q-163 -80 -252 -2 L-233 -1 Q-163 -64 -108 -4Z",m);for(let y=0;y<=16;y++){let x=y/16;n.fillStyle=m,n.fillRect(-250+x*160,-13-140*x*(1-x),2.2,12)}}n.save(),n.scale(1,-.66),n.globalAlpha=.16,v(),n.restore(),v();for(let y=0;y<160;y++)n.fillStyle="#ced8c8a8",n.fillRect(-250+a()*490,3+a()*96,4+a()*60,1.3);for(let y=0;y<6;y++)n.save(),n.translate(-270+y*23,-225+Math.sin(y)*18-y*5),n.scale(.65+a(),.8),d("M-10 -4Q-4 -5 0 0Q4 -7 12 -7Q4 -5 0 3Z",m),n.restore();n.restore();let _=n.createLinearGradient(0,0,o?0:e,o?t:0);_.addColorStop(0,o?"#f4efdc00":"#f6f0dc"),_.addColorStop(o?.43:.32,o?"#f4efdc00":"#f6f0dcf5"),_.addColorStop(o?.61:.625,o?"#f4efdc":"#f6f0dc00"),n.fillStyle=_,n.fillRect(0,0,e,t);for(let y=0;y<e*t*.08;y++)n.fillStyle=a()>.5?"#46290813":"#ffffff29",n.fillRect(a()*e,a()*t,1,1)}function gh({title:r="\u7B2C 1 \u5173 \xB7 \u9752\u83B2\u521D\u6C60",subtitle:e="\u6C5F\u5357\u5EAD\u9662 \xB7 \u56DB\u65F6\u96C5\u96C6",score:t=0,stars:i=3,maxCombo:n=1,bestScore:s=0,difficultyLabel:a="\u7ECF\u5178",dailyStreak:o=0,isDaily:l=!1}){let d=document.createElement("canvas");d.width=1080,d.height=1620;let u=d.getContext("2d"),p=419,m=()=>(p=p*16807%2147483647)/2147483647,g=u.createLinearGradient(0,0,0,1620);g.addColorStop(0,"#E8E3CF"),g.addColorStop(.45,"#F8F3E1"),g.addColorStop(1,"#EFE8D2"),u.fillStyle=g,u.fillRect(0,0,1080,1620);for(let C=0;C<18e3;C++)u.fillStyle=m()>.5?"rgba(92, 68, 36, 0.045)":"rgba(255, 255, 255, 0.16)",u.fillRect(m()*1080,m()*1620,2,2);let f=640;u.fillStyle="#B85136",u.beginPath(),u.arc(690,315,92,0,Math.PI*2),u.fill();let v=["#7D938866","#58766C88","#335850A8","#19413BD0"];for(let C=0;C<v.length;C++){u.beginPath(),u.moveTo(0,f);let D=0;for(let W=0;W<=1080;W+=4){D=D*.88+(m()-.5)*4;let G=145+62*Math.sin(W*.009+C*2.1)+34*Math.sin(W*.025+C)+12*Math.cos(W*.06),P=f-(G*(1-C*.17)+95-C*46+D);u.lineTo(W,P)}u.lineTo(1080,f);let k=u.createLinearGradient(0,f-340,0,f);k.addColorStop(0,v[C]),k.addColorStop(1,"rgba(181, 197, 184, 0)"),u.fillStyle=k,u.fill()}let _=u.createLinearGradient(0,f,0,f+230);_.addColorStop(0,"#C5D1C2"),_.addColorStop(.55,"#D8DEC9"),_.addColorStop(1,"rgba(248, 243, 225, 0)"),u.fillStyle=_,u.fillRect(0,f,1080,230);for(let C=0;C<240;C++)u.fillStyle=C%2?"rgba(255,250,230,0.45)":"rgba(26,64,56,0.12)",u.fillRect(m()*1080,f+m()*170,24+m()*90,2);u.save(),u.translate(770,f);let y=()=>{let C="#153A34";u.fillStyle=C,u.beginPath(),u.ellipse(0,0,175,16,0,Math.PI,0),u.fill(),u.fill(new Path2D("M-112 -118 Q-65 -98 -6 -160 L0 -188 L6 -160 Q65 -98 112 -118 L88 -96 Q0 -80 -88 -96 Z"));for(let D of[-68,-42,36,62])u.fillRect(D,-98,7,82);u.fillRect(-78,-42,156,4),u.fillRect(-78,-22,156,4),u.fillStyle="#B8492E";for(let D of[-84,84])u.beginPath(),u.ellipse(D,-80,6,10,0,0,Math.PI*2),u.fill();u.fillStyle=C,u.fill(new Path2D("M-118 -12 Q-215 -108 -332 -4 L-308 -2 Q-215 -86 -144 -6 Z"))};u.save(),u.scale(1,-.58),u.globalAlpha=.16,y(),u.restore(),y(),u.restore(),u.strokeStyle="rgba(155, 128, 78, 0.55)",u.lineWidth=3,u.strokeRect(46,46,988,1528),u.strokeStyle="rgba(155, 128, 78, 0.28)",u.lineWidth=1.5,u.strokeRect(58,58,964,1504),u.textAlign="center",u.fillStyle="#7C6746",u.font='500 32px "Songti SC", "STSong", serif',u.fillText(e,1080/2,150),u.fillStyle="#153B32",u.font='600 112px "STKaiti", "Kaiti SC", "Songti SC", serif',u.fillText("\u9752\u83B2\u7389\u73E0",1080/2-22,275),u.fillStyle="#A6442E",u.fillRect(1080/2+230,185,48,84),u.strokeStyle="#F7EBD8",u.lineWidth=2,u.strokeRect(1080/2+235,190,38,74),u.fillStyle="#FFF4DB",u.font='600 28px "Songti SC", serif',u.fillText("\u6E05",1080/2+254,222),u.fillText("\u8D4F",1080/2+254,254);let x=760;u.fillStyle="rgba(252, 249, 238, 0.88)",u.strokeStyle="rgba(170, 146, 98, 0.6)",u.lineWidth=2.5,u.beginPath(),u.roundRect(110,x,860,620,22),u.fill(),u.stroke();let E=l?`\u6BCF\u65E5\u4E00\u5C40 \xB7 ${a}`:`\u5EAD\u9662\u95EF\u5173 \xB7 ${a}`;u.fillStyle="#183F37",u.beginPath(),u.roundRect(1080/2-170,x+46,340,56,28),u.fill(),u.fillStyle="#FFF4DC",u.font='500 28px "Songti SC", sans-serif',u.fillText(E,1080/2,x+84),u.fillStyle="#1C3F37",u.font='600 50px "Songti SC", serif',u.fillText(r,1080/2,x+178);let M=[0,1,2].map(C=>C<i?"\u2605":"\u2606").join("   ");u.fillStyle="#C98A2E",u.font="600 66px Georgia, serif",u.fillText(M,1080/2,x+272),u.fillStyle="#153B32",u.font="600 132px Georgia, serif",u.fillText(String(t),1080/2,x+412),u.strokeStyle="rgba(155, 128, 78, 0.35)",u.lineWidth=2,u.beginPath(),u.moveTo(200,x+468),u.lineTo(880,x+468),u.stroke();let R=l&&o>0?`\u6700\u9AD8\u8FDE\u6D88 \xD7${Math.max(1,n)}\u3000\uFF5C\u3000\u5DF2\u8FDE\u7EED\u6E38\u56ED ${o} \u5929`:`\u6700\u9AD8\u8FDE\u6D88 \xD7${Math.max(1,n)}\u3000\uFF5C\u3000\u5386\u53F2\u6700\u4F73 ${s}`;return u.fillStyle="#6D5C43",u.font='500 32px "Songti SC", sans-serif',u.fillText(R,1080/2,x+540),u.fillStyle="#384B44",u.font='500 30px "Songti SC", "STSong", serif',u.fillText("\u521B\u4F5C\u8005 \xB7 \u90DD\u715C\u4F3D",1080/2-22,1490),u.fillStyle="#A6442E",u.fillRect(1080/2+116,1464,32,32),u.fillStyle="#FFF4DB",u.font='600 18px "Songti SC", serif',u.fillText("\u5370",1080/2+132,1487),u.fillStyle="#85765E",u.font='400 24px "Songti SC", serif',u.fillText("\u9752\u83B2\u7389\u73E0\u3000\uFF0F\u3000\u6C5F\u5357\u6C34\u4E61\u5EAD\u9662",1080/2,1536),d.toDataURL("image/png")}var Hu=2;var rc=0,Gu=1,Si=2;var ac=2;var sn=100,Pd=101,Ld=102;var Dd=200,Ud=201,Nd=202,Fd=203,Oo=204,zo=205,Bd=206,Od=207,zd=208,kd=209,Hd=210,Gd=211,Vd=212,Wd=213,jd=214,Xd=0,qd=1,Yd=2,Zd=3,Kd=4,$d=5,Jd=6,Qd=7;var Vu=4;var vh="attached",ep="detached",Wu=300,Wn=301,jn=302,Us=303,ko=304,Ia=306,Pt=1e3,si=1001,Ns=1002,It=1003,oc=1004;var zn=1005;var St=1006,Cs=1007;var gi=1008;var Bi=1009,ju=1010,Xu=1011,Fs=1012,lc=1013,rn=1014,Jt=1015,nr=1016,cc=1017,hc=1018,Xn=1020,qu=35902,Yu=1021,Zu=1022,Qt=1023,Ku=1024,$u=1025,Bs=1026,qn=1027,uc=1028,dc=1029,Ju=1030,pc=1031;var fc=1033,Zr=33776,Kr=33777,$r=33778,Jr=33779,Ho=35840,Go=35841,Vo=35842,Wo=35843,jo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,Ko=37810,$o=37811,Jo=37812,Qo=37813,el=37814,tl=37815,il=37816,nl=37817,sl=37818,rl=37819,al=37820,ol=37821,Qr=36492,ll=36494,cl=36495,Qu=36283,hl=36284,ul=36285,dl=36286;var Yn=2300,Zn=2301,Qa=2302,_h=2400,yh=2401,xh=2402;var ed=0,Pa=1,sr=2;var On="",Ze="srgb",wt="srgb-linear",La="linear",We="srgb";var xn=7680;var tp=512,ip=513,np=514,sp=515,rp=516,ap=517,op=518,lp=519,pl=35044;var Mh="300 es",Kn=2e3,ea=2001,Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,Hn=Math.PI/180,$n=180/Math.PI;function kt(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Mt[255&r]+Mt[r>>8&255]+Mt[r>>16&255]+Mt[r>>24&255]+"-"+Mt[255&e]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[63&t|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[255&i]+Mt[i>>8&255]+Mt[i>>16&255]+Mt[i>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function fl(r,e){return(r%e+e)%e}function Is(r,e,t){return(1-t)*r+t*e}function $t(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ve(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var rr={DEG2RAD:Hn,RAD2DEG:$n,generateUUID:kt,clamp:ht,euclideanModulo:fl,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Is,damp:function(r,e,t,i){return Is(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(fl(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(bh=r);let e=bh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Hn},radToDeg:function(r){return r*$n},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Ve,denormalize:$t},ne=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],m=i[8],g=n[0],f=n[3],v=n[6],_=n[1],y=n[4],x=n[7],E=n[2],M=n[5],R=n[8];return s[0]=a*g+o*_+l*E,s[3]=a*f+o*y+l*M,s[6]=a*v+o*x+l*R,s[1]=c*g+h*_+d*E,s[4]=c*f+h*y+d*M,s[7]=c*v+h*x+d*R,s[2]=u*g+p*_+m*E,s[5]=u*f+p*y+m*M,s[8]=u*v+p*x+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,m=t*d+i*u+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=d*g,e[1]=(n*c-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=u*g,e[4]=(h*t-n*l)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eo.makeScale(e,t)),this}rotate(e){return this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eo=new Re;function td(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Os(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function cp(){let r=Os("canvas");return r.style.display="block",r}var Sh={};function Rs(r){r in Sh||(Sh[r]=!0,console.warn(r))}var Be={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===We&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===We&&(r.r=Gn(r.r),r.g=Gn(r.g),r.b=Gn(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===On?La:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function vi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Gn(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Th=[.64,.33,.3,.6,.15,.06],wh=[.2126,.7152,.0722],Eh=[.3127,.329],Ah=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Mn;Be.define({[wt]:{primaries:Th,whitePoint:Eh,transfer:La,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:wh,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:Th,whitePoint:Eh,transfer:We,toXYZ:Ah,fromXYZ:Rh,luminanceCoefficients:wh,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mn===void 0&&(Mn=Os("canvas")),Mn.width=e.width,Mn.height=e.height;let i=Mn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*vi(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*vi(t[i]/255)):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hp=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=kt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(to(n[a].image)):s.push(to(n[a]))}else s=to(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function to(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?ml.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var up=0,vt=class r extends Oi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=kt(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pt:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Ns:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Pt:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Ns:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null,vt.DEFAULT_MAPPING=Wu,vt.DEFAULT_ANISOTROPY=1;var Ge=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],g=l[2],f=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,E=(v+1)/2,M=(h+u)/4,R=(d+g)/4,C=(m+f)/4;return y>x&&y>E?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=M/i,s=R/i):x>E?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=M/n,s=C/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=R/s,n=C/s),this.set(i,n,s,t),this}let _=Math.sqrt((f-m)*(f-m)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(d-g)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends Oi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new vt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ta(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ia=class extends vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],p=s[a+1],m=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(d!==g||l!==u||c!==p||h!==m){let f=1-o,v=l*u+c*p+h*m+d*g,_=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let E=Math.sqrt(y),M=Math.atan2(E,v*_);f=Math.sin(f*M)/E,o=Math.sin(o*M)/E}let x=o*_;if(l=l*f+u*x,c=c*f+p*x,h=h*f+m*x,d=d*f+g*x,f===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*d+l*p-c*u,e[t+1]=l*m+h*u+c*d-o*p,e[t+2]=c*m+h*p+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new S,Ch=new Ct,Lt=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(s,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),fr.subVectors(this.max,ms),bn.subVectors(e.a,ms),Sn.subVectors(e.b,ms),Tn.subVectors(e.c,ms),Ai.subVectors(Sn,bn),Ri.subVectors(Tn,Sn),Ki.subVectors(bn,Tn);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ki.z,Ki.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ki.z,0,-Ki.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ki.y,Ki.x,0];return!!no(t,bn,Sn,Tn,fr)&&(t=[1,0,0,0,1,0,0,0,1],!!no(t,bn,Sn,Tn,fr)&&(mr.crossVectors(Ai,Ri),t=[mr.x,mr.y,mr.z],no(t,bn,Sn,Tn,fr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ci=[new S,new S,new S,new S,new S,new S,new S,new S],Yt=new S,pr=new Lt,bn=new S,Sn=new S,Tn=new S,Ai=new S,Ri=new S,Ki=new S,ms=new S,fr=new S,mr=new S,$i=new S;function no(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){$i.fromArray(r,s);let o=n.x*Math.abs($i.x)+n.y*Math.abs($i.y)+n.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),h=i.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dp=new Lt,gs=new S,so=new S,Dt=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(gs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(so)),this.expandByPoint(gs.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new S,ro=new S,gr=new S,Ci=new S,ao=new S,vr=new S,oo=new S,an=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ro.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(ro);let s=.5*e.distanceTo(t),a=-this.direction.dot(gr),o=Ci.dot(this.direction),l=-Ci.dot(gr),c=Ci.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ro).addScaledVector(gr,u),p}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let i=hi.dot(this.direction),n=hi.dot(hi)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,n,s){ao.subVectors(t,e),vr.subVectors(i,e),oo.crossVectors(ao,vr);let a,o=this.direction.dot(oo);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ci.subVectors(this.origin,e);let l=a*this.direction.dot(vr.crossVectors(Ci,vr));if(l<0)return null;let c=a*this.direction.dot(ao.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(oo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class r{constructor(e,t,i,n,s,a,o,l,c,h,d,u,p,m,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,d,u,p,m,g,f)}set(e,t,i,n,s,a,o,l,c,h,d,u,p,m,g,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=n,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=m,v[11]=g,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/wn.setFromMatrixColumn(e,0).length(),s=1/wn.setFromMatrixColumn(e,1).length(),a=1/wn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,m=c*h,g=c*d;t[0]=u+g*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,m=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,g=o*d;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+m,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pp,e,fp)}lookAt(e,t,i){let n=this.elements;return Nt.subVectors(e,t),Nt.lengthSq()===0&&(Nt.z=1),Nt.normalize(),Ii.crossVectors(i,Nt),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Nt.x+=1e-4:Nt.z+=1e-4,Nt.normalize(),Ii.crossVectors(i,Nt)),Ii.normalize(),_r.crossVectors(Nt,Ii),n[0]=Ii.x,n[4]=_r.x,n[8]=Nt.x,n[1]=Ii.y,n[5]=_r.y,n[9]=Nt.y,n[2]=Ii.z,n[6]=_r.z,n[10]=Nt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],m=i[2],g=i[6],f=i[10],v=i[14],_=i[3],y=i[7],x=i[11],E=i[15],M=n[0],R=n[4],C=n[8],D=n[12],k=n[1],W=n[5],G=n[9],P=n[13],N=n[2],j=n[6],q=n[10],$=n[14],K=n[3],ce=n[7],fe=n[11],J=n[15];return s[0]=a*M+o*k+l*N+c*K,s[4]=a*R+o*W+l*j+c*ce,s[8]=a*C+o*G+l*q+c*fe,s[12]=a*D+o*P+l*$+c*J,s[1]=h*M+d*k+u*N+p*K,s[5]=h*R+d*W+u*j+p*ce,s[9]=h*C+d*G+u*q+p*fe,s[13]=h*D+d*P+u*$+p*J,s[2]=m*M+g*k+f*N+v*K,s[6]=m*R+g*W+f*j+v*ce,s[10]=m*C+g*G+f*q+v*fe,s[14]=m*D+g*P+f*$+v*J,s[3]=_*M+y*k+x*N+E*K,s[7]=_*R+y*W+x*j+E*ce,s[11]=_*C+y*G+x*q+E*fe,s[15]=_*D+y*P+x*$+E*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*d+t*o*u+n*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],g=e[13],f=e[14],v=e[15],_=d*f*c-g*u*c+g*l*p-o*f*p-d*l*v+o*u*v,y=m*u*c-h*f*c-m*l*p+a*f*p+h*l*v-a*u*v,x=h*g*c-m*d*c+m*o*p-a*g*p-h*o*v+a*d*v,E=m*d*l-h*g*l-m*o*u+a*g*u+h*o*f-a*d*f,M=t*_+i*y+n*x+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=_*R,e[1]=(g*u*s-d*f*s-g*n*p+i*f*p+d*n*v-i*u*v)*R,e[2]=(o*f*s-g*l*s+g*n*c-i*f*c-o*n*v+i*l*v)*R,e[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*R,e[4]=y*R,e[5]=(h*f*s-m*u*s+m*n*p-t*f*p-h*n*v+t*u*v)*R,e[6]=(m*l*s-a*f*s-m*n*c+t*f*c+a*n*v-t*l*v)*R,e[7]=(a*u*s-h*l*s+h*n*c-t*u*c-a*n*p+t*l*p)*R,e[8]=x*R,e[9]=(m*d*s-h*g*s-m*i*p+t*g*p+h*i*v-t*d*v)*R,e[10]=(a*g*s-m*o*s+m*i*c-t*g*c-a*i*v+t*o*v)*R,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*R,e[12]=E*R,e[13]=(h*g*n-m*d*n+m*i*u-t*g*u-h*i*f+t*d*f)*R,e[14]=(m*o*n-a*g*n-m*i*l+t*g*l+a*i*f-t*o*f)*R,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,m=s*d,g=a*h,f=a*d,v=o*d,_=l*c,y=l*h,x=l*d,E=i.x,M=i.y,R=i.z;return n[0]=(1-(g+v))*E,n[1]=(p+x)*E,n[2]=(m-y)*E,n[3]=0,n[4]=(p-x)*M,n[5]=(1-(u+v))*M,n[6]=(f+_)*M,n[7]=0,n[8]=(m+y)*R,n[9]=(f-_)*R,n[10]=(1-(u+g))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=wn.set(n[0],n[1],n[2]).length(),a=wn.set(n[4],n[5],n[6]).length(),o=wn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Zt.copy(this);let l=1/s,c=1/a,h=1/o;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=c,Zt.elements[5]*=c,Zt.elements[6]*=c,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,m;if(o===Kn)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==ea)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-s),u=(t+e)*c,p=(i+n)*h,m,g;if(o===Kn)m=(a+s)*d,g=-2*d;else{if(o!==ea)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*d,g=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wn=new S,Zt=new xe,pp=new S(0,0,0),fp=new S(1,1,1),Ii=new S,_r=new S,Nt=new S,Ih=new xe,Ph=new Ct,ri=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},mp=0,Lh=new S,En=new Ct,ui=new xe,yr=new S,vs=new S,gp=new S,vp=new Ct,Dh=new S(1,0,0),Uh=new S(0,1,0),Nh=new S(0,0,1),Fh={type:"added"},_p={type:"removed"},An={type:"childadded",child:null},lo={type:"childremoved",child:null},Ke=class r extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=kt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new ri,i=new Ct,n=new S(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new xe},normalMatrix:{value:new Re}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.multiply(En),this}rotateOnWorldAxis(e,t){return En.setFromAxisAngle(e,t),this.quaternion.premultiply(En),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yr.copy(e):yr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(vs,yr,this.up):ui.lookAt(yr,vs,this.up),this.quaternion.setFromRotationMatrix(ui),n&&(ui.extractRotation(n.matrixWorld),En.setFromRotationMatrix(ui),this.quaternion.premultiply(En.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fh),An.child=e,this.dispatchEvent(An),An.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fh),An.child=e,this.dispatchEvent(An),An.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Ke.DEFAULT_UP=new S(0,1,0),Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=new S,di=new S,co=new S,pi=new S,Rn=new S,Cn=new S,Bh=new S,ho=new S,uo=new S,po=new S,fo=new Ge,mo=new Ge,go=new Ge,mi=class r{constructor(e=new S,t=new S,i=new S){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Kt.subVectors(e,t),n.cross(Kt);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Kt.subVectors(n,t),di.subVectors(i,t),co.subVectors(e,t);let a=Kt.dot(Kt),o=Kt.dot(di),l=Kt.dot(co),c=di.dot(di),h=di.dot(co),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,pi)!==null&&pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return fo.setScalar(0),mo.setScalar(0),go.setScalar(0),fo.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,i),go.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(fo,s.x),a.addScaledVector(mo,s.y),a.addScaledVector(go,s.z),a}static isFrontFacing(e,t,i,n){return Kt.subVectors(i,t),di.subVectors(e,t),Kt.cross(di).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),di.subVectors(this.a,this.b),.5*Kt.cross(di).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Rn.subVectors(n,i),Cn.subVectors(s,i),ho.subVectors(e,i);let l=Rn.dot(ho),c=Cn.dot(ho);if(l<=0&&c<=0)return t.copy(i);uo.subVectors(e,n);let h=Rn.dot(uo),d=Cn.dot(uo);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Rn,a);po.subVectors(e,s);let p=Rn.dot(po),m=Cn.dot(po);if(m>=0&&p<=m)return t.copy(s);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Cn,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Bh.subVectors(s,n),o=(d-h)/(d-h+(p-m)),t.copy(n).addScaledVector(Bh,o);let v=1/(f+g+u);return a=g*v,o=u*v,t.copy(i).addScaledVector(Rn,a).addScaledVector(Cn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},xr={h:0,s:0,l:0};function vo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Be.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Be.workingColorSpace){return this.r=e,this.g=t,this.b=i,Be.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Be.workingColorSpace){if(e=fl(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=vo(a,s,e+1/3),this.g=vo(a,s,e),this.b=vo(a,s,e-1/3)}return Be.toWorkingColorSpace(this,n),this}setStyle(e,t=Ze){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ze){let i=id[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ze){return Be.fromWorkingColorSpace(bt.copy(this),e),65536*Math.round(ht(255*bt.r,0,255))+256*Math.round(ht(255*bt.g,0,255))+Math.round(ht(255*bt.b,0,255))}getHexString(e=Ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Be.workingColorSpace){Be.fromWorkingColorSpace(bt.copy(this),t);let i=bt.r,n=bt.g,s=bt.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Be.workingColorSpace){return Be.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Ze){Be.fromWorkingColorSpace(bt.copy(this),e);let t=bt.r,i=bt.g,n=bt.b;return e!==Ze?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(xr);let i=Is(Pi.h,xr.h,t),n=Is(Pi.s,xr.s,t),s=Is(Pi.l,xr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bt=new ge;ge.NAMES=id;var yp=0,Ut=class extends Oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=kt(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oo,this.blendDst=zo,this.blendEquation=sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xn,this.stencilZFail=xn,this.stencilZPass=xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oo&&(i.blendSrc=this.blendSrc),this.blendDst!==zo&&(i.blendDst=this.blendDst),this.blendEquation!==sn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},tt=class extends Ut{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qm=xp();function xp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var lt=new S,Mr=new ne,st=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pl,this.updateRanges=[],this.gpuType=Jt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$t(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$t(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$t(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$t(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$t(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}};var na=class extends st{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var sa=class extends st{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var be=class extends st{constructor(e,t,i){super(new Float32Array(e),t,i)}},Mp=0,zt=new xe,_o=new Ke,In=new S,Ft=new Lt,_s=new Lt,gt=new S,ke=class r extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=kt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?sa:na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Re().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,i){return zt.makeTranslation(e,t,i),this.applyMatrix4(zt),this}scale(e,t,i){return zt.makeScale(e,t,i),this.applyMatrix4(zt),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(In).negate(),this.translate(In.x,In.y,In.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let i=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Ft.min,_s.min),Ft.expandByPoint(gt),gt.addVectors(Ft.max,_s.max),Ft.expandByPoint(gt)):(Ft.expandByPoint(_s.min),Ft.expandByPoint(_s.max))}Ft.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)gt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(gt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gt.fromBufferAttribute(o,c),l&&(In.fromBufferAttribute(e,c),gt.add(In)),n=Math.max(n,i.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new S,l[C]=new S;let c=new S,h=new S,d=new S,u=new ne,p=new ne,m=new ne,g=new S,f=new S;function v(C,D,k){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,k),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,k),h.sub(c),d.sub(c),p.sub(u),m.sub(u);let W=1/(p.x*m.y-m.x*p.y);isFinite(W)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(W),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(W),o[C].add(g),o[D].add(g),o[k].add(g),l[C].add(f),l[D].add(f),l[k].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,D=_.length;C<D;++C){let k=_[C],W=k.start;for(let G=W,P=W+k.count;G<P;G+=3)v(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let y=new S,x=new S,E=new S,M=new S;function R(C){E.fromBufferAttribute(n,C),M.copy(E);let D=o[C];y.copy(D),y.sub(E.multiplyScalar(E.dot(D))).normalize(),x.crossVectors(M,D);let k=x.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,D=_.length;C<D;++C){let k=_[C],W=k.start;for(let G=W,P=W+k.count;G<P;G+=3)R(e.getX(G+0)),R(e.getX(G+1)),R(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new st(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new S,s=new S,a=new S,o=new S,l=new S,c=new S,h=new S,d=new S;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),g=e.getX(u+1),f=e.getX(u+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gt.fromBufferAttribute(e,t),gt.normalize(),e.setXYZ(t,gt.x,gt.y,gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)u[m++]=c[p++]}return new st(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new xe,Ji=new an,br=new Dt,zh=new S,Sr=new S,Tr=new S,wr=new S,yo=new S,Er=new S,kh=new S,Ar=new S,Ee=class extends Ke{constructor(e=new ke,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){Er.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(yo.fromBufferAttribute(d,e),a?Er.addScaledVector(yo,h):Er.addScaledVector(yo.sub(t),h))}t.add(Er)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),br.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(br,zh)===null||Ji.origin.distanceToSquared(zh)>(e.far-e.near)**2))return;Oh.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(Oh),i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ji)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let f=u[m],v=a[f.materialIndex];for(let _=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));_<y;_+=3)n=Rr(this,v,e,i,c,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)n=Rr(this,a,e,i,c,h,d,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let f=u[m],v=a[f.materialIndex];for(let _=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));_<y;_+=3)n=Rr(this,v,e,i,c,h,d,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)n=Rr(this,a,e,i,c,h,d,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function Rr(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Sr),r.getVertexPosition(l,Tr),r.getVertexPosition(c,wr);let h=(function(d,u,p,m,g,f,v,_){let y;if(y=u.side===1?m.intersectTriangle(v,f,g,!0,_):m.intersectTriangle(g,f,v,u.side===0,_),y===null)return null;Ar.copy(_),Ar.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(Ar);return x<p.near||x>p.far?null:{distance:x,point:Ar.clone(),object:d}})(r,e,t,i,Sr,Tr,wr,kh);if(h){let d=new S;mi.getBarycoord(kh,Sr,Tr,wr,d),n&&(h.uv=mi.getInterpolatedAttribute(n,o,l,c,d,new ne)),s&&(h.uv1=mi.getInterpolatedAttribute(s,o,l,c,d,new ne)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,d,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new S,materialIndex:0};mi.getNormal(Sr,Tr,wr,u.normal),h.face=u,h.barycoord=d}return h}var ai=class r extends ke{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function m(g,f,v,_,y,x,E,M,R,C,D){let k=x/R,W=E/C,G=x/2,P=E/2,N=M/2,j=R+1,q=C+1,$=0,K=0,ce=new S;for(let fe=0;fe<q;fe++){let J=fe*W-P;for(let se=0;se<j;se++){let oe=se*k-G;ce[g]=oe*_,ce[f]=J*y,ce[v]=N,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[f]=0,ce[v]=M>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(se/R),d.push(1-fe/C),$+=1}}for(let fe=0;fe<C;fe++)for(let J=0;J<R;J++){let se=u+J+j*fe,oe=u+J+j*(fe+1),he=u+(J+1)+j*(fe+1),le=u+(J+1)+j*fe;l.push(se,oe,le),l.push(oe,he,le),K+=6}o.addGroup(p,K,D),p+=K,u+=$}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Rt(r){let e={};for(let t=0;t<r.length;t++){let i=Jn(r[t]);for(let n in i)e[n]=i[n]}return e}function nd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Be.workingColorSpace}var bp={clone:Jn,merge:Rt},oi=class extends Ut{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ks=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new S,Hh=new ne,Gh=new ne,ot=class extends ks{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*$n*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Hn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*$n*Math.atan(Math.tan(.5*Hn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Gh),t.subVectors(Gh,Hh)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Hn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pn=-90,_l=class extends Ke{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ot(Pn,1,e,t);n.layers=this.layers,this.add(n);let s=new ot(Pn,1,e,t);s.layers=this.layers,this.add(s);let a=new ot(Pn,1,e,t);a.layers=this.layers,this.add(a);let o=new ot(Pn,1,e,t);o.layers=this.layers,this.add(o);let l=new ot(Pn,1,e,t);l.layers=this.layers,this.add(l);let c=new ot(Pn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ea)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ra=class extends vt{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Wn,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new ra(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:St}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ai(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Ee(n,s),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=St),new _l(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},xo=new S,Sp=new S,Tp=new Re,Bt=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=xo.subVectors(i,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Tp.getNormalMatrix(e),n=this.coplanarPoint(xo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new Dt,Cr=new S,Qn=class{constructor(e=new Bt,t=new Bt,i=new Bt,n=new Bt,s=new Bt,a=new Bt){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],m=n[9],g=n[10],f=n[11],v=n[12],_=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-s,u-c,f-p,x-v).normalize(),i[1].setComponents(l+s,u+c,f+p,x+v).normalize(),i[2].setComponents(l+a,u+h,f+m,x+_).normalize(),i[3].setComponents(l-a,u-h,f-m,x-_).normalize(),i[4].setComponents(l-o,u-d,f-g,x-y).normalize(),t===Kn)i[5].setComponents(l+o,u+d,f+g,x+y).normalize();else{if(t!==ea)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Cr.x=n.normal.x>0?e.max.x:e.min.x,Cr.y=n.normal.y>0?e.max.y:e.min.y,Cr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function wp(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var zi=class r extends ke{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],m=[],g=[],f=[];for(let v=0;v<h;v++){let _=v*u-a;for(let y=0;y<c;y++){let x=y*d-s;m.push(x,-_,0),g.push(0,0,1),f.push(y/o),f.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<o;_++){let y=_+c*v,x=_+c*(v+1),E=_+1+c*(v+1),M=_+1+c*v;p.push(y,x,M),p.push(x,E,M)}this.setIndex(p),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ie={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ae={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},ni={basic:{uniforms:Rt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Rt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Rt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Rt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Rt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Rt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Rt([ae.points,ae.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Rt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Rt([ae.common,ae.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Rt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Rt([ae.sprite,ae.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Rt([ae.common,ae.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Rt([ae.lights,ae.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};ni.physical={uniforms:Rt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Ir={r:0,b:0,g:0},en=new ri,Ep=new xe;function Ap(r,e,t,i,n,s,a){let o=new ge(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function m(f){let v=f.isScene===!0?f.background:null;return v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v}function g(f,v){f.getRGB(Ir,nd(r)),i.buffers.color.setClear(Ir.r,Ir.g,Ir.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(f,v=1){o.set(f),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){let v=!1,_=m(f);_===null?g(o,h):_&&_.isColor&&(g(_,1),v=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Ia)?(c===void 0&&(c=new Ee(new ai(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Jn(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,x,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),en.copy(v.backgroundRotation),en.x*=-1,en.y*=-1,en.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(en.y*=-1,en.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(en)),c.material.toneMapped=Be.getTransfer(_.colorSpace)!==We,d===_&&u===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=_,u=_.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ee(new zi(2,2),new oi({name:"BackgroundMaterial",uniforms:Jn(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Be.getTransfer(_.colorSpace)!==We,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&u===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=_,u=_.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}function Rp(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let _=[],y=[],x=[];for(let E=0;E<t;E++)_[E]=0,y[E]=0,x[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let _=0,y=v.length;_<y;_++)v[_]=0}function d(v){u(v,0)}function u(v,_){let y=s.newAttributes,x=s.enabledAttributes,E=s.attributeDivisors;y[v]=1,x[v]===0&&(r.enableVertexAttribArray(v),x[v]=1),E[v]!==_&&(r.vertexAttribDivisor(v,_),E[v]=_)}function p(){let v=s.newAttributes,_=s.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==v[y]&&(r.disableVertexAttribArray(y),_[y]=0)}function m(v,_,y,x,E,M,R){R===!0?r.vertexAttribIPointer(v,_,y,E,M):r.vertexAttribPointer(v,_,y,x,E,M)}function g(){f(),a=!0,s!==n&&(s=n,o(s.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(v,_,y,x,E){let M=!1,R=(function(C,D,k){let W=k.wireframe===!0,G=i[C.id];G===void 0&&(G={},i[C.id]=G);let P=G[D.id];P===void 0&&(P={},G[D.id]=P);let N=P[W];return N===void 0&&(N=c(r.createVertexArray()),P[W]=N),N})(x,y,_);s!==R&&(s=R,o(s.object)),M=(function(C,D,k,W){let G=s.attributes,P=D.attributes,N=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let $=G[q],K=P[q];if(K===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),$===void 0||$.attribute!==K||K&&$.data!==K.data)return!0;N++}return s.attributesNum!==N||s.index!==W})(v,x,y,E),M&&(function(C,D,k,W){let G={},P=D.attributes,N=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let $=P[q];$===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let K={};K.attribute=$,$&&$.data&&(K.data=$.data),G[q]=K,N++}s.attributes=G,s.attributesNum=N,s.index=W})(v,x,y,E),E!==null&&e.update(E,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(C,D,k,W){h();let G=W.attributes,P=k.getAttributes(),N=D.defaultAttributeValues;for(let j in P){let q=P[j];if(q.location>=0){let $=G[j];if($===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let K=$.normalized,ce=$.itemSize,fe=e.get($);if(fe===void 0)continue;let J=fe.buffer,se=fe.type,oe=fe.bytesPerElement,he=se===r.INT||se===r.UNSIGNED_INT||$.gpuType===lc;if($.isInterleavedBufferAttribute){let le=$.data,A=le.stride,w=$.offset;if(le.isInstancedInterleavedBuffer){for(let B=0;B<q.locationSize;B++)u(q.location+B,le.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let B=0;B<q.locationSize;B++)d(q.location+B);r.bindBuffer(r.ARRAY_BUFFER,J);for(let B=0;B<q.locationSize;B++)m(q.location+B,ce/q.locationSize,se,K,A*oe,(w+ce/q.locationSize*B)*oe,he)}else{if($.isInstancedBufferAttribute){for(let le=0;le<q.locationSize;le++)u(q.location+le,$.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let le=0;le<q.locationSize;le++)d(q.location+le);r.bindBuffer(r.ARRAY_BUFFER,J);for(let le=0;le<q.locationSize;le++)m(q.location+le,ce/q.locationSize,se,K,ce*oe,ce/q.locationSize*le*oe,he)}}else if(N!==void 0){let K=N[j];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(q.location,K);break;case 3:r.vertexAttrib3fv(q.location,K);break;case 4:r.vertexAttrib4fv(q.location,K);break;default:r.vertexAttrib1fv(q.location,K)}}}}p()})(v,_,y,x),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let v in i){let _=i[v];for(let y in _){let x=_[y];for(let E in x)l(x[E].object),delete x[E];delete _[y]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let _=i[v.id];for(let y in _){let x=_[y];for(let E in x)l(x[E].object),delete x[E];delete _[y]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let _ in i){let y=i[_];if(y[v.id]===void 0)continue;let x=y[v.id];for(let E in x)l(x[E].object),delete x[E];delete y[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Cp(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)n(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,i,1)}}}function Ip(r,e,t,i){let n;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(u){return u===Qt||i.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Bi&&i.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Jt&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Pp(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Bt,o=new Re,l={value:null,needsUpdate:!1};function c(h,d,u,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=u+4*m,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,y=u;_!==m;++_,y+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,_=4*v,y=f.clippingState||null;l.value=y,y=c(p,d,_,u);for(let x=0;x!==_;++x)y[x]=t[x];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}}}function Lp(r){let e=new WeakMap;function t(n,s){return s===Us?n.mapping=Wn:s===ko&&(n.mapping=jn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Us||s===ko){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new yl(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var es=class extends ks{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=[.125,.215,.35,.446,.526,.582],ys=20,Mo=new es,Wh=new ge,bo=null,So=0,To=0,wo=!1,nn=(1+Math.sqrt(5))/2,Ln=1/nn,jh=[new S(-nn,Ln,0),new S(nn,Ln,0),new S(-Ln,0,nn),new S(Ln,0,nn),new S(0,nn,-Ln),new S(0,nn,Ln),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],ts=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bo,So,To),this._renderer.xr.enabled=wo,e.scissorTest=!1,Pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wn||e.mapping===jn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:nr,format:Qt,colorSpace:wt,depthBuffer:!1},n=Xh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Vh.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let m=1/p;u>a-4?m=Vh[u-a+4-1]:u===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,v=1+g,_=[f,f,v,f,v,v,f,f,v,v,f,v],y=6,x=6,E=3,M=2,R=1,C=new Float32Array(E*x*y),D=new Float32Array(M*x*y),k=new Float32Array(R*x*y);for(let G=0;G<y;G++){let P=G%3*2/3-1,N=G>2?0:-1,j=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];C.set(j,E*x*G),D.set(_,M*x*G);let q=[G,G,G,G,G,G];k.set(q,R*x*G)}let W=new ke;W.setAttribute("position",new st(C,E)),W.setAttribute("uv",new st(D,M)),W.setAttribute("faceIndex",new st(k,R)),o.push(W),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ys),h=new S(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:mc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new Ee(this._lodPlanes[0],e);this._renderer.compile(t,Mo)}_sceneToCubeUV(e,t,i,n){let s=new ot(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Wh),l.toneMapping=0,l.autoClear=!1;let d=new tt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Ee(new ai,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Wh),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):f===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;Pr(n,f*v,g>2?v:0,v,v),l.setRenderTarget(n),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Wn||e.mapping===jn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Pr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Mo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jh[(n-s-1)%jh.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Ee(this._lodPlanes[n],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/p,g=isFinite(s)?1+Math.floor(3*m):ys;g>ys&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],v=0;for(let x=0;x<ys;++x){let E=x/m,M=Math.exp(-E*E/2);f.push(M),x===0?v+=M:x<g&&(v+=2*M)}for(let x=0;x<f.length;x++)f[x]=f[x]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let y=this._sizeLods[n];Pr(t,3*y*(n>_-4?n-_+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Mo)}};function Xh(r,e,t){let i=new ei(r,e,t);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function qh(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yh(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function Dp(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===Us||s===ko,o=s===Wn||s===jn;if(a||o){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new ts(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new ts(r)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Up(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Rs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Np(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let f=0,v=g.length;f<v;f+=3){let _=g[f+0],y=g[f+1],x=g[f+2];c.push(_,y,y,x,x,_)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let f=0,v=g.length/3-1;f<v;f+=3){let _=f+0,y=f+1,x=f+2;c.push(_,y,y,x,x,_)}}}let p=new(td(c)?sa:na)(c,1);p.version=u;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Fp(r,e,t){let i,n,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(i,l,n,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function Bp(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Op(r,e,t){let i=new WeakMap,n=new Ge;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let C=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let y=a.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*x*4*h),M=new ia(E,y,x,h);M.type=Jt,M.needsUpdate=!0;let R=4*_;for(let D=0;D<h;D++){let k=g[D],W=f[D],G=v[D],P=y*x*4*D;for(let N=0;N<k.count;N++){let j=N*R;u===!0&&(n.fromBufferAttribute(k,N),E[P+j+0]=n.x,E[P+j+1]=n.y,E[P+j+2]=n.z,E[P+j+3]=0),p===!0&&(n.fromBufferAttribute(W,N),E[P+j+4]=n.x,E[P+j+5]=n.y,E[P+j+6]=n.z,E[P+j+7]=0),m===!0&&(n.fromBufferAttribute(G,N),E[P+j+8]=n.x,E[P+j+9]=n.y,E[P+j+10]=n.z,E[P+j+11]=G.itemSize===4?n.w:1)}}d={count:h,texture:M,size:new ne(y,x)},i.set(a,d),a.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function zp(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var aa=class extends vt{constructor(e,t,i,n,s,a,o,l,c,h=1026){if(h!==Bs&&h!==qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bs&&(i=rn),i===void 0&&h===qn&&(i=Xn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:It,this.minFilter=l!==void 0?l:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rd=new vt,Zh=new aa(1,1),ad=new ia,od=new vl,ld=new ra,Kh=[],$h=[],Jh=new Float32Array(16),Qh=new Float32Array(9),eu=new Float32Array(4);function os(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Kh[n];if(s===void 0&&(s=new Float32Array(n),Kh[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function dt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function pt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Da(r,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function kp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Hp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;r.uniform2fv(this.addr,e),pt(t,e)}}function Gp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;r.uniform3fv(this.addr,e),pt(t,e)}}function Vp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;r.uniform4fv(this.addr,e),pt(t,e)}}function Wp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;eu.set(i),r.uniformMatrix2fv(this.addr,!1,eu),pt(t,i)}}function jp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;Qh.set(i),r.uniformMatrix3fv(this.addr,!1,Qh),pt(t,i)}}function Xp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,i))return;Jh.set(i),r.uniformMatrix4fv(this.addr,!1,Jh),pt(t,i)}}function qp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Yp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;r.uniform2iv(this.addr,e),pt(t,e)}}function Zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;r.uniform3iv(this.addr,e),pt(t,e)}}function Kp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;r.uniform4iv(this.addr,e),pt(t,e)}}function $p(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;r.uniform2uiv(this.addr,e),pt(t,e)}}function Qp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;r.uniform3uiv(this.addr,e),pt(t,e)}}function ef(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;r.uniform4uiv(this.addr,e),pt(t,e)}}function tf(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Zh.compareFunction=515,s=Zh):s=rd,t.setTexture2D(e||s,n)}function nf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||od,n)}function sf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ld,n)}function rf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ad,n)}function af(r,e){r.uniform1fv(this.addr,e)}function of(r,e){let t=os(e,this.size,2);r.uniform2fv(this.addr,t)}function lf(r,e){let t=os(e,this.size,3);r.uniform3fv(this.addr,t)}function cf(r,e){let t=os(e,this.size,4);r.uniform4fv(this.addr,t)}function hf(r,e){let t=os(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function uf(r,e){let t=os(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function df(r,e){let t=os(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function pf(r,e){r.uniform1iv(this.addr,e)}function ff(r,e){r.uniform2iv(this.addr,e)}function mf(r,e){r.uniform3iv(this.addr,e)}function gf(r,e){r.uniform4iv(this.addr,e)}function vf(r,e){r.uniform1uiv(this.addr,e)}function _f(r,e){r.uniform2uiv(this.addr,e)}function yf(r,e){r.uniform3uiv(this.addr,e)}function xf(r,e){r.uniform4uiv(this.addr,e)}function Mf(r,e,t){let i=this.cache,n=e.length,s=Da(t,n);dt(i,s)||(r.uniform1iv(this.addr,s),pt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||rd,s[a])}function bf(r,e,t){let i=this.cache,n=e.length,s=Da(t,n);dt(i,s)||(r.uniform1iv(this.addr,s),pt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||od,s[a])}function Sf(r,e,t){let i=this.cache,n=e.length,s=Da(t,n);dt(i,s)||(r.uniform1iv(this.addr,s),pt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||ld,s[a])}function Tf(r,e,t){let i=this.cache,n=e.length,s=Da(t,n);dt(i,s)||(r.uniform1iv(this.addr,s),pt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||ad,s[a])}var xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return kp;case 35664:return Hp;case 35665:return Gp;case 35666:return Vp;case 35674:return Wp;case 35675:return jp;case 35676:return Xp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return Kp;case 5125:return $p;case 36294:return Jp;case 36295:return Qp;case 36296:return ef;case 35678:case 36198:case 36298:case 36306:case 35682:return tf;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return sf;case 36289:case 36303:case 36311:case 36292:return rf}})(t.type)}},Ml=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return af;case 35664:return of;case 35665:return lf;case 35666:return cf;case 35674:return hf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return pf;case 35667:case 35671:return ff;case 35668:case 35672:return mf;case 35669:case 35673:return gf;case 5125:return vf;case 36294:return _f;case 36295:return yf;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Sf;case 36289:case 36303:case 36311:case 36292:return Tf}})(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Eo=/(\w+)(\])?(\[|\.)?/g;function tu(r,e){r.seq.push(e),r.map[e.id]=e}function wf(r,e,t){let i=r.name,n=i.length;for(Eo.lastIndex=0;;){let s=Eo.exec(i),a=Eo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){tu(t,c===void 0?new xl(o,r,e):new Ml(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new bl(o),tu(t,h)),t=h}}}var Vn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);wf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function iu(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Ef=0,nu=new Re;function su(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Af(r,e){let t=(function(i){Be._getMatrix(nu,Be.workingColorSpace,i);let n=`mat3( ${nu.elements.map((s=>s.toFixed(4)))} )`;switch(Be.getTransfer(i)){case La:return[n,"LinearTransferOETF"];case We:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rf(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lr=new S;function Cf(){return Be.getLuminanceCoefficients(Lr),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Lr.x.toFixed(4)}, ${Lr.y.toFixed(4)}, ${Lr.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xs(r){return r!==""}function ru(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function au(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var If=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(r){return r.replace(If,Lf)}var Pf=new Map;function Lf(r,e){let t=Ie[e];if(t===void 0){let i=Pf.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Sl(t)}var Df=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(r){return r.replace(Df,Uf)}function Uf(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function lu(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Nf(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(W){let G="SHADOWMAP_TYPE_BASIC";return W.shadowMapType===1?G="SHADOWMAP_TYPE_PCF":W.shadowMapType===2?G="SHADOWMAP_TYPE_PCF_SOFT":W.shadowMapType===3&&(G="SHADOWMAP_TYPE_VSM"),G})(t),c=(function(W){let G="ENVMAP_TYPE_CUBE";if(W.envMap)switch(W.envMapMode){case Wn:case jn:G="ENVMAP_TYPE_CUBE";break;case Ia:G="ENVMAP_TYPE_CUBE_UV"}return G})(t),h=(function(W){let G="ENVMAP_MODE_REFLECTION";return W.envMap&&W.envMapMode===jn&&(G="ENVMAP_MODE_REFRACTION"),G})(t),d=(function(W){let G="ENVMAP_BLENDING_NONE";if(W.envMap)switch(W.combine){case 0:G="ENVMAP_BLENDING_MULTIPLY";break;case 1:G="ENVMAP_BLENDING_MIX";break;case 2:G="ENVMAP_BLENDING_ADD"}return G})(t),u=(function(W){let G=W.envMapCubeUVHeight;if(G===null)return null;let P=Math.log2(G)-2,N=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,P),112)),texelHeight:N,maxMip:P}})(t),p=(function(W){return[W.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",W.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)})(t),m=(function(W){let G=[];for(let P in W){let N=W[P];N!==!1&&G.push("#define "+P+" "+N)}return G.join(`
`)})(s),g=n.createProgram(),f,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xs).join(`
`),f.length>0&&(f+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xs).join(`
`),v.length>0&&(v+=`
`)):(f=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),v=[lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ie.tonemapping_pars_fragment:"",t.toneMapping!==0?Rf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Af("linearToOutputTexel",t.outputColorSpace),Cf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=Sl(a),a=ru(a,t),a=au(a,t),o=Sl(o),o=ru(o,t),o=au(o,t),a=ou(a),o=ou(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=_+f+a,x=_+v+o,E=iu(n,n.VERTEX_SHADER,y),M=iu(n,n.FRAGMENT_SHADER,x);function R(W){if(r.debug.checkShaderErrors){let G=n.getProgramInfoLog(g).trim(),P=n.getShaderInfoLog(E).trim(),N=n.getShaderInfoLog(M).trim(),j=!0,q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,E,M);else{let $=su(n,E,"vertex"),K=su(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+G+`
`+$+`
`+K)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):P!==""&&N!==""||(q=!1);q&&(W.diagnostics={runnable:j,programLog:G,vertexShader:{log:P,prefix:f},fragmentShader:{log:N,prefix:v}})}n.deleteShader(E),n.deleteShader(M),C=new Vn(n,g),D=(function(G,P){let N={},j=G.getProgramParameter(P,G.ACTIVE_ATTRIBUTES);for(let q=0;q<j;q++){let $=G.getActiveAttrib(P,q),K=$.name,ce=1;$.type===G.FLOAT_MAT2&&(ce=2),$.type===G.FLOAT_MAT3&&(ce=3),$.type===G.FLOAT_MAT4&&(ce=4),N[K]={type:$.type,location:G.getAttribLocation(P,K),locationSize:ce}}return N})(n,g)}let C,D;n.attachShader(g,E),n.attachShader(g,M),t.index0AttributeName!==void 0?n.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g),this.getUniforms=function(){return C===void 0&&R(this),C},this.getAttributes=function(){return D===void 0&&R(this),D};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=n.getProgramParameter(g,37297)),k},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ef++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}var Ff=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wl(e),t.set(e,i)),i}},wl=class{constructor(e){this.id=Ff++,this.code=e,this.usedTimes=0}};function Bf(r,e,t,i,n,s,a){let o=new zs,l=new Tl,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,v,_,y,x){let E=y.fog,M=x.geometry,R=f.isMeshStandardMaterial?y.environment:null,C=(f.isMeshStandardMaterial?t:e).get(f.envMap||R),D=C&&C.mapping===Ia?C.image.height:null,k=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let W=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,G=W!==void 0?W.length:0,P,N,j,q,$=0;if(M.morphAttributes.position!==void 0&&($=1),M.morphAttributes.normal!==void 0&&($=2),M.morphAttributes.color!==void 0&&($=3),k){let ds=ni[k];P=ds.vertexShader,N=ds.fragmentShader}else P=f.vertexShader,N=f.fragmentShader,l.update(f),j=l.getVertexShaderID(f),q=l.getFragmentShaderID(f);let K=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),fe=x.isInstancedMesh===!0,J=x.isBatchedMesh===!0,se=!!f.map,oe=!!f.matcap,he=!!C,le=!!f.aoMap,A=!!f.lightMap,w=!!f.bumpMap,B=!!f.normalMap,F=!!f.displacementMap,I=!!f.emissiveMap,U=!!f.metalnessMap,b=!!f.roughnessMap,L=f.anisotropy>0,z=f.clearcoat>0,te=f.dispersion>0,O=f.iridescence>0,Q=f.sheen>0,Z=f.transmission>0,ie=L&&!!f.anisotropyMap,de=z&&!!f.clearcoatMap,ue=z&&!!f.clearcoatNormalMap,_e=z&&!!f.clearcoatRoughnessMap,Te=O&&!!f.iridescenceMap,ze=O&&!!f.iridescenceThicknessMap,Le=Q&&!!f.sheenColorMap,ye=Q&&!!f.sheenRoughnessMap,He=!!f.specularMap,Xe=!!f.specularColorMap,Qe=!!f.specularIntensityMap,me=Z&&!!f.transmissionMap,Ne=Z&&!!f.thicknessMap,je=!!f.gradientMap,_n=!!f.alphaMap,hr=f.alphaTest>0,Wt=!!f.alphaHash,ti=!!f.extensions,Xi=0;f.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(Xi=r.toneMapping));let H={shaderID:k,shaderType:f.type,shaderName:f.name,vertexShader:P,fragmentShader:N,defines:f.defines,customVertexShaderID:j,customFragmentShaderID:q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:J,batchingColor:J&&x._colorsTexture!==null,instancing:fe,instancingColor:fe&&x.instanceColor!==null,instancingMorph:fe&&x.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:wt,alphaToCoverage:!!f.alphaToCoverage,map:se,matcap:oe,envMap:he,envMapMode:he&&C.mapping,envMapCubeUVHeight:D,aoMap:le,lightMap:A,bumpMap:w,normalMap:B,displacementMap:u&&F,emissiveMap:I,normalMapObjectSpace:B&&f.normalMapType===1,normalMapTangentSpace:B&&f.normalMapType===0,metalnessMap:U,roughnessMap:b,anisotropy:L,anisotropyMap:ie,clearcoat:z,clearcoatMap:de,clearcoatNormalMap:ue,clearcoatRoughnessMap:_e,dispersion:te,iridescence:O,iridescenceMap:Te,iridescenceThicknessMap:ze,sheen:Q,sheenColorMap:Le,sheenRoughnessMap:ye,specularMap:He,specularColorMap:Xe,specularIntensityMap:Qe,transmission:Z,transmissionMap:me,thicknessMap:Ne,gradientMap:je,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:_n,alphaTest:hr,alphaHash:Wt,combine:f.combine,mapUv:se&&g(f.map.channel),aoMapUv:le&&g(f.aoMap.channel),lightMapUv:A&&g(f.lightMap.channel),bumpMapUv:w&&g(f.bumpMap.channel),normalMapUv:B&&g(f.normalMap.channel),displacementMapUv:F&&g(f.displacementMap.channel),emissiveMapUv:I&&g(f.emissiveMap.channel),metalnessMapUv:U&&g(f.metalnessMap.channel),roughnessMapUv:b&&g(f.roughnessMap.channel),anisotropyMapUv:ie&&g(f.anisotropyMap.channel),clearcoatMapUv:de&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(f.sheenRoughnessMap.channel),specularMapUv:He&&g(f.specularMap.channel),specularColorMapUv:Xe&&g(f.specularColorMap.channel),specularIntensityMapUv:Qe&&g(f.specularIntensityMap.channel),transmissionMapUv:me&&g(f.transmissionMap.channel),thicknessMapUv:Ne&&g(f.thicknessMap.channel),alphaMapUv:_n&&g(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(B||L),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(se||_n),fog:!!E,useFog:f.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ce,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:$,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Xi,decodeVideoTexture:se&&f.map.isVideoTexture===!0&&Be.getTransfer(f.map.colorSpace)===We,decodeVideoTextureEmissive:I&&f.emissiveMap.isVideoTexture===!0&&Be.getTransfer(f.emissiveMap.colorSpace)===We,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ti&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ti&&f.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(f){let v=[];if(f.shaderID?v.push(f.shaderID):(v.push(f.customVertexShaderID),v.push(f.customFragmentShaderID)),f.defines!==void 0)for(let _ in f.defines)v.push(_),v.push(f.defines[_]);return f.isRawShaderMaterial===!1&&((function(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)})(v,f),(function(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)})(v,f),v.push(r.outputColorSpace)),v.push(f.customProgramCacheKey),v.join()},getUniforms:function(f){let v=m[f.type],_;if(v){let y=ni[v];_=bp.clone(y.uniforms)}else _=f.uniforms;return _},acquireProgram:function(f,v){let _;for(let y=0,x=h.length;y<x;y++){let E=h[y];if(E.cacheKey===v){_=E,++_.usedTimes;break}}return _===void 0&&(_=new Nf(r,v,f,s),h.push(_)),_},releaseProgram:function(f){if(--f.usedTimes==0){let v=h.indexOf(f);h[v]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Of(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function zf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function cu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function hu(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||zf),i.length>1&&i.sort(o||cu),n.length>1&&n.sort(o||cu)}}}function kf(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new hu,r.set(e,[n])):t>=i.length?(n=new hu,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Hf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new ge};break;case"SpotLight":t={position:new S,direction:new S,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new S,halfWidth:new S,halfHeight:new S}}return r[e.id]=t,t}}}var Gf=0;function Vf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Wf(r){let e=new Hf,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new S);let n=new S,s=new xe,a=new xe;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,u=0,p=0,m=0,g=0,f=0,v=0,_=0,y=0,x=0,E=0;o.sort(Vf);for(let R=0,C=o.length;R<C;R++){let D=o[R],k=D.color,W=D.intensity,G=D.distance,P=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=k.r*W,c+=k.g*W,h+=k.b*W;else if(D.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(D.sh.coefficients[N],W);E++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let j=D.shadow,q=t.get(D);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=P,i.directionalShadowMatrix[d]=D.shadow.matrix,f++}i.directional[d]=N,d++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(k).multiplyScalar(W),N.distance=G,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,i.spot[p]=N;let j=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,j.updateMatrices(D),D.castShadow&&x++),i.spotLightMatrix[p]=j.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.spotShadow[p]=q,i.spotShadowMap[p]=P,_++}p++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(k).multiplyScalar(W),N.halfWidth.set(.5*D.width,0,0),N.halfHeight.set(0,.5*D.height,0),i.rectArea[m]=N,m++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let j=D.shadow,q=t.get(D);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,i.pointShadow[u]=q,i.pointShadowMap[u]=P,i.pointShadowMatrix[u]=D.shadow.matrix,v++}i.point[u]=N,u++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(W),N.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[g]=N,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===d&&M.pointLength===u&&M.spotLength===p&&M.rectAreaLength===m&&M.hemiLength===g&&M.numDirectionalShadows===f&&M.numPointShadows===v&&M.numSpotShadows===_&&M.numSpotMaps===y&&M.numLightProbes===E||(i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=u,i.hemi.length=g,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+y-x,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=E,M.directionalLength=d,M.pointLength=u,M.spotLength=p,M.rectAreaLength=m,M.hemiLength=g,M.numDirectionalShadows=f,M.numPointShadows=v,M.numSpotShadows=_,M.numSpotMaps=y,M.numLightProbes=E,i.version=Gf++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,m=l.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let v=o[g];if(v.isDirectionalLight){let _=i.directional[c];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),c++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),p++}}},state:i}}function uu(r){let e=new Wf(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function jf(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new uu(r),e.set(t,[s])):i>=n.length?(s=new uu(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var El=class extends Ut{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends Ut{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xf(r,e,t){let i=new Qn,n=new ne,s=new ne,a=new Ge,o=new El({depthPacking:3201}),l=new Al,c={},h=t.maxTextureSize,d={[rc]:1,[Gu]:0,[Si]:2},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ke;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ee(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function _(M,R){let C=e.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ei(n.x,n.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(R,null,C,u,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(R,null,C,p,g,null)}function y(M,R,C,D){let k=null,W=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(W!==void 0)k=W;else if(k=C.isPointLight===!0?l:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=k.uuid,P=R.uuid,N=c[G];N===void 0&&(N={},c[G]=N);let j=N[P];j===void 0&&(j=k.clone(),N[P]=j,R.addEventListener("dispose",E)),k=j}return k.visible=R.visible,k.wireframe=R.wireframe,k.side=D===3?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:d[R.side],k.alphaMap=R.alphaMap,k.alphaTest=R.alphaTest,k.map=R.map,k.clipShadows=R.clipShadows,k.clippingPlanes=R.clippingPlanes,k.clipIntersection=R.clipIntersection,k.displacementMap=R.displacementMap,k.displacementScale=R.displacementScale,k.displacementBias=R.displacementBias,k.wireframeLinewidth=R.wireframeLinewidth,k.linewidth=R.linewidth,C.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(r.properties.get(k).light=C),k}function x(M,R,C,D,k){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let G=e.update(M),P=M.material;if(Array.isArray(P)){let N=G.groups;for(let j=0,q=N.length;j<q;j++){let $=N[j],K=P[$.materialIndex];if(K&&K.visible){let ce=y(M,K,D,k);M.onBeforeShadow(r,M,R,C,G,ce,$),r.renderBufferDirect(C,null,G,ce,M,$),M.onAfterShadow(r,M,R,C,G,ce,$)}}}else if(P.visible){let N=y(M,P,D,k);M.onBeforeShadow(r,M,R,C,G,N,null),r.renderBufferDirect(C,null,G,N,M,null),M.onAfterShadow(r,M,R,C,G,N,null)}}let W=M.children;for(let G=0,P=W.length;G<P;G++)x(W[G],R,C,D,k)}function E(M){M.target.removeEventListener("dispose",E);for(let R in c){let C=c[R],D=M.target.uuid;D in C&&(C[D].dispose(),delete C[D])}}this.render=function(M,R,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let D=r.getRenderTarget(),k=r.getActiveCubeFace(),W=r.getActiveMipmapLevel(),G=r.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let P=v!==3&&this.type===3,N=v===3&&this.type!==3;for(let j=0,q=M.length;j<q;j++){let $=M[j],K=$.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;n.copy(K.mapSize);let ce=K.getFrameExtents();if(n.multiply(ce),s.copy(K.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/ce.x),n.x=s.x*ce.x,K.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/ce.y),n.y=s.y*ce.y,K.mapSize.y=s.y)),K.map===null||P===!0||N===!0){let J=this.type!==3?{minFilter:It,magFilter:It}:{};K.map!==null&&K.map.dispose(),K.map=new ei(n.x,n.y,J),K.map.texture.name=$.name+".shadowMap",K.camera.updateProjectionMatrix()}r.setRenderTarget(K.map),r.clear();let fe=K.getViewportCount();for(let J=0;J<fe;J++){let se=K.getViewport(J);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),G.viewport(a),K.updateMatrices($,J),i=K.getFrustum(),x(R,C,K.camera,$,this.type)}K.isPointLightShadow!==!0&&this.type===3&&_(K,C),K.needsUpdate=!1}v=this.type,f.needsUpdate=!1,r.setRenderTarget(D,k,W)}}var qf={[Xd]:1,[Yd]:6,[Kd]:7,[Zd]:5,[qd]:0,[Jd]:2,[Qd]:4,[$d]:3};function Yf(r,e){let t=new function(){let b=!1,L=new Ge,z=null,te=new Ge(0,0,0,0);return{setMask:function(O){z===O||b||(r.colorMask(O,O,O,O),z=O)},setLocked:function(O){b=O},setClear:function(O,Q,Z,ie,de){de===!0&&(O*=ie,Q*=ie,Z*=ie),L.set(O,Q,Z,ie),te.equals(L)===!1&&(r.clearColor(O,Q,Z,ie),te.copy(L))},reset:function(){b=!1,z=null,te.set(-1,0,0,0)}}},i=new function(){let b=!1,L=!1,z=null,te=null,O=null;return{setReversed:function(Q){if(L!==Q){let Z=e.get("EXT_clip_control");L?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT);let ie=O;O=null,this.setClear(ie)}L=Q},getReversed:function(){return L},setTest:function(Q){Q?he(r.DEPTH_TEST):le(r.DEPTH_TEST)},setMask:function(Q){z===Q||b||(r.depthMask(Q),z=Q)},setFunc:function(Q){if(L&&(Q=qf[Q]),te!==Q){switch(Q){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}te=Q}},setLocked:function(Q){b=Q},setClear:function(Q){O!==Q&&(L&&(Q=1-Q),r.clearDepth(Q),O=Q)},reset:function(){b=!1,z=null,te=null,O=null,L=!1}}},n=new function(){let b=!1,L=null,z=null,te=null,O=null,Q=null,Z=null,ie=null,de=null;return{setTest:function(ue){b||(ue?he(r.STENCIL_TEST):le(r.STENCIL_TEST))},setMask:function(ue){L===ue||b||(r.stencilMask(ue),L=ue)},setFunc:function(ue,_e,Te){z===ue&&te===_e&&O===Te||(r.stencilFunc(ue,_e,Te),z=ue,te=_e,O=Te)},setOp:function(ue,_e,Te){Q===ue&&Z===_e&&ie===Te||(r.stencilOp(ue,_e,Te),Q=ue,Z=_e,ie=Te)},setLocked:function(ue){b=ue},setClear:function(ue){de!==ue&&(r.clearStencil(ue),de=ue)},reset:function(){b=!1,L=null,z=null,te=null,O=null,Q=null,Z=null,ie=null,de=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,g=null,f=null,v=null,_=null,y=null,x=new ge(0,0,0),E=0,M=!1,R=null,C=null,D=null,k=null,W=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,N=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(j)[1]),P=N>=1):j.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),P=N>=2);let q=null,$={},K=r.getParameter(r.SCISSOR_BOX),ce=r.getParameter(r.VIEWPORT),fe=new Ge().fromArray(K),J=new Ge().fromArray(ce);function se(b,L,z,te){let O=new Uint8Array(4),Q=r.createTexture();r.bindTexture(b,Q),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Z=0;Z<z;Z++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,te,0,r.RGBA,r.UNSIGNED_BYTE,O):r.texImage2D(L+Z,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,O);return Q}let oe={};function he(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function le(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}oe[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),oe[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),oe[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),he(r.DEPTH_TEST),i.setFunc(3),F(!1),I(1),he(r.CULL_FACE),B(0);let A={[sn]:r.FUNC_ADD,[Pd]:r.FUNC_SUBTRACT,[Ld]:r.FUNC_REVERSE_SUBTRACT};A[103]=r.MIN,A[104]=r.MAX;let w={[Dd]:r.ZERO,[Ud]:r.ONE,[Nd]:r.SRC_COLOR,[Oo]:r.SRC_ALPHA,[Hd]:r.SRC_ALPHA_SATURATE,[zd]:r.DST_COLOR,[Bd]:r.DST_ALPHA,[Fd]:r.ONE_MINUS_SRC_COLOR,[zo]:r.ONE_MINUS_SRC_ALPHA,[kd]:r.ONE_MINUS_DST_COLOR,[Od]:r.ONE_MINUS_DST_ALPHA,[Gd]:r.CONSTANT_COLOR,[Vd]:r.ONE_MINUS_CONSTANT_COLOR,[Wd]:r.CONSTANT_ALPHA,[jd]:r.ONE_MINUS_CONSTANT_ALPHA};function B(b,L,z,te,O,Q,Z,ie,de,ue){if(b!==0){if(u===!1&&(he(r.BLEND),u=!0),b===5)O=O||L,Q=Q||z,Z=Z||te,L===m&&O===v||(r.blendEquationSeparate(A[L],A[O]),m=L,v=O),z===g&&te===f&&Q===_&&Z===y||(r.blendFuncSeparate(w[z],w[te],w[Q],w[Z]),g=z,f=te,_=Q,y=Z),ie.equals(x)!==!1&&de===E||(r.blendColor(ie.r,ie.g,ie.b,de),x.copy(ie),E=de),p=b,M=!1;else if(b!==p||ue!==M){if(m===sn&&v===sn||(r.blendEquation(r.FUNC_ADD),m=sn,v=sn),ue)switch(b){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}g=null,f=null,_=null,y=null,x.set(0,0,0),E=0,p=b,M=ue}}else u===!0&&(le(r.BLEND),u=!1)}function F(b){R!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),R=b)}function I(b){b!==0?(he(r.CULL_FACE),b!==C&&(b===1?r.cullFace(r.BACK):b===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):le(r.CULL_FACE),C=b}function U(b,L,z){b?(he(r.POLYGON_OFFSET_FILL),k===L&&W===z||(r.polygonOffset(L,z),k=L,W=z)):le(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:he,disable:le,bindFramebuffer:function(b,L){return l[b]!==L&&(r.bindFramebuffer(b,L),l[b]=L,b===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=L),b===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(b,L){let z=h,te=!1;if(b){z=c.get(L),z===void 0&&(z=[],c.set(L,z));let O=b.textures;if(z.length!==O.length||z[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,Z=O.length;Q<Z;Q++)z[Q]=r.COLOR_ATTACHMENT0+Q;z.length=O.length,te=!0}}else z[0]!==r.BACK&&(z[0]=r.BACK,te=!0);te&&r.drawBuffers(z)},useProgram:function(b){return d!==b&&(r.useProgram(b),d=b,!0)},setBlending:B,setMaterial:function(b,L){b.side===2?le(r.CULL_FACE):he(r.CULL_FACE);let z=b.side===1;L&&(z=!z),F(z),b.blending===1&&b.transparent===!1?B(0):B(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let te=b.stencilWrite;n.setTest(te),te&&(n.setMask(b.stencilWriteMask),n.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),n.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),U(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):le(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:I,setLineWidth:function(b){b!==D&&(P&&r.lineWidth(b),D=b)},setPolygonOffset:U,setScissorTest:function(b){b?he(r.SCISSOR_TEST):le(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+G-1),q!==b&&(r.activeTexture(b),q=b)},bindTexture:function(b,L,z){z===void 0&&(z=q===null?r.TEXTURE0+G-1:q);let te=$[z];te===void 0&&(te={type:void 0,texture:void 0},$[z]=te),te.type===b&&te.texture===L||(q!==z&&(r.activeTexture(z),q=z),r.bindTexture(b,L||oe[b]),te.type=b,te.texture=L)},unbindTexture:function(){let b=$[q];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,L){let z=a.get(L);z===void 0&&(z=new WeakMap,a.set(L,z));let te=z.get(b);te===void 0&&(te=r.getUniformBlockIndex(L,b.name),z.set(b,te))},uniformBlockBinding:function(b,L){let z=a.get(L).get(b);s.get(L)!==z&&(r.uniformBlockBinding(L,z,b.__bindingPointIndex),s.set(L,z))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){fe.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),fe.copy(b))},viewport:function(b){J.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),J.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},q=null,$={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,g=null,f=null,v=null,_=null,y=null,x=new ge(0,0,0),E=0,M=!1,R=null,C=null,D=null,k=null,W=null,fe.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function du(r,e,t,i){let n=(function(s){switch(s){case Bi:case ju:return{byteLength:1,components:1};case Fs:case Xu:case nr:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case rn:case lc:case Jt:return{byteLength:4,components:1};case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case Yu:case Ku:return r*e;case $u:return r*e*2;case uc:case dc:return r*e/n.components*n.byteLength;case Ju:case pc:return r*e*2/n.components*n.byteLength;case Zu:return r*e*3/n.components*n.byteLength;case Qt:case fc:return r*e*4/n.components*n.byteLength;case Zr:case Kr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $r:case Jr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Go:case Wo:return Math.max(r,16)*Math.max(e,8)/4;case Ho:case Vo:return Math.max(r,8)*Math.max(e,8)/2;case jo:case Xo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case qo:case Yo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case el:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case tl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case nl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case rl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case ol:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Qr:case ll:case cl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Qu:case hl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zf(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return p?new OffscreenCanvas(A,w):Os("canvas")}function g(A,w,B){let F=1,I=le(A);if((I.width>B||I.height>B)&&(F=B/Math.max(I.width,I.height)),F<1){if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let U=Math.floor(F*I.width),b=Math.floor(F*I.height);d===void 0&&(d=m(U,b));let L=w?m(U,b):d;return L.width=U,L.height=b,L.getContext("2d").drawImage(A,0,0,U,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+U+"x"+b+")."),L}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),A}return A}function f(A){return A.generateMipmaps}function v(A){r.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(A,w,B,F,I=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let U=w;if(w===r.RED&&(B===r.FLOAT&&(U=r.R32F),B===r.HALF_FLOAT&&(U=r.R16F),B===r.UNSIGNED_BYTE&&(U=r.R8)),w===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(U=r.R8UI),B===r.UNSIGNED_SHORT&&(U=r.R16UI),B===r.UNSIGNED_INT&&(U=r.R32UI),B===r.BYTE&&(U=r.R8I),B===r.SHORT&&(U=r.R16I),B===r.INT&&(U=r.R32I)),w===r.RG&&(B===r.FLOAT&&(U=r.RG32F),B===r.HALF_FLOAT&&(U=r.RG16F),B===r.UNSIGNED_BYTE&&(U=r.RG8)),w===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(U=r.RG8UI),B===r.UNSIGNED_SHORT&&(U=r.RG16UI),B===r.UNSIGNED_INT&&(U=r.RG32UI),B===r.BYTE&&(U=r.RG8I),B===r.SHORT&&(U=r.RG16I),B===r.INT&&(U=r.RG32I)),w===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(U=r.RGB8UI),B===r.UNSIGNED_SHORT&&(U=r.RGB16UI),B===r.UNSIGNED_INT&&(U=r.RGB32UI),B===r.BYTE&&(U=r.RGB8I),B===r.SHORT&&(U=r.RGB16I),B===r.INT&&(U=r.RGB32I)),w===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),B===r.UNSIGNED_INT&&(U=r.RGBA32UI),B===r.BYTE&&(U=r.RGBA8I),B===r.SHORT&&(U=r.RGBA16I),B===r.INT&&(U=r.RGBA32I)),w===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),w===r.RGBA){let b=I?La:Be.getTransfer(F);B===r.FLOAT&&(U=r.RGBA32F),B===r.HALF_FLOAT&&(U=r.RGBA16F),B===r.UNSIGNED_BYTE&&(U=b===We?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return U!==r.R16F&&U!==r.R32F&&U!==r.RG16F&&U!==r.RG32F&&U!==r.RGBA16F&&U!==r.RGBA32F||e.get("EXT_color_buffer_float"),U}function x(A,w){let B;return A?w===null||w===rn||w===Xn?B=r.DEPTH24_STENCIL8:w===Jt?B=r.DEPTH32F_STENCIL8:w===Fs&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===rn||w===Xn?B=r.DEPTH_COMPONENT24:w===Jt?B=r.DEPTH_COMPONENT32F:w===Fs&&(B=r.DEPTH_COMPONENT16),B}function E(A,w){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==It&&A.minFilter!==St?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function M(A){let w=A.target;w.removeEventListener("dispose",M),(function(B){let F=i.get(B);if(F.__webglInit===void 0)return;let I=B.source,U=u.get(I);if(U){let b=U[F.__cacheKey];b.usedTimes--,b.usedTimes===0&&C(B),Object.keys(U).length===0&&u.delete(I)}i.remove(B)})(w),w.isVideoTexture&&h.delete(w)}function R(A){let w=A.target;w.removeEventListener("dispose",R),(function(B){let F=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(F.__webglFramebuffer[U]))for(let b=0;b<F.__webglFramebuffer[U].length;b++)r.deleteFramebuffer(F.__webglFramebuffer[U][b]);else r.deleteFramebuffer(F.__webglFramebuffer[U]);F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer[U])}else{if(Array.isArray(F.__webglFramebuffer))for(let U=0;U<F.__webglFramebuffer.length;U++)r.deleteFramebuffer(F.__webglFramebuffer[U]);else r.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&r.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let U=0;U<F.__webglColorRenderbuffer.length;U++)F.__webglColorRenderbuffer[U]&&r.deleteRenderbuffer(F.__webglColorRenderbuffer[U]);F.__webglDepthRenderbuffer&&r.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let I=B.textures;for(let U=0,b=I.length;U<b;U++){let L=i.get(I[U]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),a.memory.textures--),i.remove(I[U])}i.remove(B)})(w)}function C(A){let w=i.get(A);r.deleteTexture(w.__webglTexture);let B=A.source;delete u.get(B)[w.__cacheKey],a.memory.textures--}let D=0;function k(A,w){let B=i.get(A);if(A.isVideoTexture&&(function(F){let I=a.render.frame;h.get(F)!==I&&(h.set(F,I),F.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let F=A.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void q(B,A,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+w)}let W={[Pt]:r.REPEAT,[si]:r.CLAMP_TO_EDGE,[Ns]:r.MIRRORED_REPEAT},G={[It]:r.NEAREST,[oc]:r.NEAREST_MIPMAP_NEAREST,[zn]:r.NEAREST_MIPMAP_LINEAR,[St]:r.LINEAR,[Cs]:r.LINEAR_MIPMAP_NEAREST,[gi]:r.LINEAR_MIPMAP_LINEAR},P={[tp]:r.NEVER,[lp]:r.ALWAYS,[ip]:r.LESS,[sp]:r.LEQUAL,[np]:r.EQUAL,[op]:r.GEQUAL,[rp]:r.GREATER,[ap]:r.NOTEQUAL};function N(A,w){if(w.type!==Jt||e.has("OES_texture_float_linear")!==!1||w.magFilter!==St&&w.magFilter!==Cs&&w.magFilter!==zn&&w.magFilter!==gi&&w.minFilter!==St&&w.minFilter!==Cs&&w.minFilter!==zn&&w.minFilter!==gi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,W[w.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,W[w.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,W[w.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,G[w.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,P[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===It||w.minFilter!==zn&&w.minFilter!==gi||w.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function j(A,w){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",M));let F=w.source,I=u.get(F);I===void 0&&(I={},u.set(F,I));let U=(function(b){let L=[];return L.push(b.wrapS),L.push(b.wrapT),L.push(b.wrapR||0),L.push(b.magFilter),L.push(b.minFilter),L.push(b.anisotropy),L.push(b.internalFormat),L.push(b.format),L.push(b.type),L.push(b.generateMipmaps),L.push(b.premultiplyAlpha),L.push(b.flipY),L.push(b.unpackAlignment),L.push(b.colorSpace),L.join()})(w);if(U!==A.__cacheKey){I[U]===void 0&&(I[U]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),I[U].usedTimes++;let b=I[A.__cacheKey];b!==void 0&&(I[A.__cacheKey].usedTimes--,b.usedTimes===0&&C(w)),A.__cacheKey=U,A.__webglTexture=I[U].texture}return B}function q(A,w,B){let F=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(F=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(F=r.TEXTURE_3D);let I=j(A,w),U=w.source;t.bindTexture(F,A.__webglTexture,r.TEXTURE0+B);let b=i.get(U);if(U.version!==b.__version||I===!0){t.activeTexture(r.TEXTURE0+B);let L=Be.getPrimaries(Be.workingColorSpace),z=w.colorSpace===On?null:Be.getPrimaries(w.colorSpace),te=w.colorSpace===On||L===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let O=g(w.image,!1,n.maxTextureSize);O=he(w,O);let Q=s.convert(w.format,w.colorSpace),Z=s.convert(w.type),ie,de=y(w.internalFormat,Q,Z,w.colorSpace,w.isVideoTexture);N(F,w);let ue=w.mipmaps,_e=w.isVideoTexture!==!0,Te=b.__version===void 0||I===!0,ze=U.dataReady,Le=E(w,O);if(w.isDepthTexture)de=x(w.format===qn,w.type),Te&&(_e?t.texStorage2D(r.TEXTURE_2D,1,de,O.width,O.height):t.texImage2D(r.TEXTURE_2D,0,de,O.width,O.height,0,Q,Z,null));else if(w.isDataTexture)if(ue.length>0){_e&&Te&&t.texStorage2D(r.TEXTURE_2D,Le,de,ue[0].width,ue[0].height);for(let ye=0,He=ue.length;ye<He;ye++)ie=ue[ye],_e?ze&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ie.width,ie.height,Q,Z,ie.data):t.texImage2D(r.TEXTURE_2D,ye,de,ie.width,ie.height,0,Q,Z,ie.data);w.generateMipmaps=!1}else _e?(Te&&t.texStorage2D(r.TEXTURE_2D,Le,de,O.width,O.height),ze&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,O.width,O.height,Q,Z,O.data)):t.texImage2D(r.TEXTURE_2D,0,de,O.width,O.height,0,Q,Z,O.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,de,ue[0].width,ue[0].height,O.depth);for(let ye=0,He=ue.length;ye<He;ye++)if(ie=ue[ye],w.format!==Qt)if(Q!==null)if(_e){if(ze)if(w.layerUpdates.size>0){let Xe=du(ie.width,ie.height,w.format,w.type);for(let Qe of w.layerUpdates){let me=ie.data.subarray(Qe*Xe/ie.data.BYTES_PER_ELEMENT,(Qe+1)*Xe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,Qe,ie.width,ie.height,1,Q,me)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,O.depth,Q,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,de,ie.width,ie.height,O.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?ze&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,O.depth,Q,Z,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,de,ie.width,ie.height,O.depth,0,Q,Z,ie.data)}else{_e&&Te&&t.texStorage2D(r.TEXTURE_2D,Le,de,ue[0].width,ue[0].height);for(let ye=0,He=ue.length;ye<He;ye++)ie=ue[ye],w.format!==Qt?Q!==null?_e?ze&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,ie.width,ie.height,Q,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,de,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?ze&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ie.width,ie.height,Q,Z,ie.data):t.texImage2D(r.TEXTURE_2D,ye,de,ie.width,ie.height,0,Q,Z,ie.data)}else if(w.isDataArrayTexture)if(_e){if(Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,de,O.width,O.height,O.depth),ze)if(w.layerUpdates.size>0){let ye=du(O.width,O.height,w.format,w.type);for(let He of w.layerUpdates){let Xe=O.data.subarray(He*ye/O.data.BYTES_PER_ELEMENT,(He+1)*ye/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,He,O.width,O.height,1,Q,Z,Xe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,Q,Z,O.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,de,O.width,O.height,O.depth,0,Q,Z,O.data);else if(w.isData3DTexture)_e?(Te&&t.texStorage3D(r.TEXTURE_3D,Le,de,O.width,O.height,O.depth),ze&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,Q,Z,O.data)):t.texImage3D(r.TEXTURE_3D,0,de,O.width,O.height,O.depth,0,Q,Z,O.data);else if(w.isFramebufferTexture){if(Te)if(_e)t.texStorage2D(r.TEXTURE_2D,Le,de,O.width,O.height);else{let ye=O.width,He=O.height;for(let Xe=0;Xe<Le;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,de,ye,He,0,Q,Z,null),ye>>=1,He>>=1}}else if(ue.length>0){if(_e&&Te){let ye=le(ue[0]);t.texStorage2D(r.TEXTURE_2D,Le,de,ye.width,ye.height)}for(let ye=0,He=ue.length;ye<He;ye++)ie=ue[ye],_e?ze&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Q,Z,ie):t.texImage2D(r.TEXTURE_2D,ye,de,Q,Z,ie);w.generateMipmaps=!1}else if(_e){if(Te){let ye=le(O);t.texStorage2D(r.TEXTURE_2D,Le,de,ye.width,ye.height)}ze&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Q,Z,O)}else t.texImage2D(r.TEXTURE_2D,0,de,Q,Z,O);f(w)&&v(F),b.__version=U.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function $(A,w,B,F,I,U){let b=s.convert(B.format,B.colorSpace),L=s.convert(B.type),z=y(B.internalFormat,b,L,B.colorSpace),te=i.get(w),O=i.get(B);if(O.__renderTarget=w,!te.__hasExternalTextures){let Q=Math.max(1,w.width>>U),Z=Math.max(1,w.height>>U);I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?t.texImage3D(I,U,z,Q,Z,w.depth,0,b,L,null):t.texImage2D(I,U,z,Q,Z,0,b,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),oe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,F,I,O.__webglTexture,0,se(w)):(I===r.TEXTURE_2D||I>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,F,I,O.__webglTexture,U),t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(A,w,B){if(r.bindRenderbuffer(r.RENDERBUFFER,A),w.depthBuffer){let F=w.depthTexture,I=F&&F.isDepthTexture?F.type:null,U=x(w.stencilBuffer,I),b=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=se(w);oe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,U,w.width,w.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,U,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,U,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,A)}else{let F=w.textures;for(let I=0;I<F.length;I++){let U=F[I],b=s.convert(U.format,U.colorSpace),L=s.convert(U.type),z=y(U.internalFormat,b,L,U.colorSpace),te=se(w);B&&oe(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,te,z,w.width,w.height):oe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,z,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,z,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(A){let w=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let F=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),F){let I=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,F.removeEventListener("dispose",I)};F.addEventListener("dispose",I),w.__depthDisposeCallback=I}w.__boundDepthTexture=F}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,F),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=i.get(I.depthTexture);U.__renderTarget=I,U.__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),k(I.depthTexture,0);let b=U.__webglTexture,L=se(I);if(I.depthTexture.format===Bs)oe(I)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,b,0);else{if(I.depthTexture.format!==qn)throw new Error("Unknown depthTexture format");oe(I)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,b,0)}})(w.__webglFramebuffer,A)}else if(B){w.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[F]),w.__webglDepthbuffer[F]===void 0)w.__webglDepthbuffer[F]=r.createRenderbuffer(),K(w.__webglDepthbuffer[F],A,!1);else{let I=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=w.__webglDepthbuffer[F];r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,I,r.RENDERBUFFER,U)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),K(w.__webglDepthbuffer,A,!1);else{let F=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,I),r.framebufferRenderbuffer(r.FRAMEBUFFER,F,r.RENDERBUFFER,I)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let fe=[],J=[];function se(A){return Math.min(n.maxSamples,A.samples)}function oe(A){let w=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function he(A,w){let B=A.colorSpace,F=A.format,I=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==wt&&B!==On&&(Be.getTransfer(B)===We?F===Qt&&I===Bi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function le(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=D;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),D+=1,A},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(A,w){let B=i.get(A);A.version>0&&B.__version!==A.version?q(B,A,w):t.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(A,w){let B=i.get(A);A.version>0&&B.__version!==A.version?q(B,A,w):t.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(A,w){let B=i.get(A);A.version>0&&B.__version!==A.version?(function(F,I,U){if(I.image.length!==6)return;let b=j(F,I),L=I.source;t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+U);let z=i.get(L);if(L.version!==z.__version||b===!0){t.activeTexture(r.TEXTURE0+U);let te=Be.getPrimaries(Be.workingColorSpace),O=I.colorSpace===On?null:Be.getPrimaries(I.colorSpace),Q=I.colorSpace===On||te===O?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Z=I.isCompressedTexture||I.image[0].isCompressedTexture,ie=I.image[0]&&I.image[0].isDataTexture,de=[];for(let me=0;me<6;me++)de[me]=Z||ie?ie?I.image[me].image:I.image[me]:g(I.image[me],!0,n.maxCubemapSize),de[me]=he(I,de[me]);let ue=de[0],_e=s.convert(I.format,I.colorSpace),Te=s.convert(I.type),ze=y(I.internalFormat,_e,Te,I.colorSpace),Le=I.isVideoTexture!==!0,ye=z.__version===void 0||b===!0,He=L.dataReady,Xe,Qe=E(I,ue);if(N(r.TEXTURE_CUBE_MAP,I),Z){Le&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Qe,ze,ue.width,ue.height);for(let me=0;me<6;me++){Xe=de[me].mipmaps;for(let Ne=0;Ne<Xe.length;Ne++){let je=Xe[Ne];I.format!==Qt?_e!==null?Le?He&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,je.width,je.height,_e,je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,ze,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?He&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,je.width,je.height,_e,Te,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,ze,je.width,je.height,0,_e,Te,je.data)}}}else{if(Xe=I.mipmaps,Le&&ye){Xe.length>0&&Qe++;let me=le(de[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Qe,ze,me.width,me.height)}for(let me=0;me<6;me++)if(ie){Le?He&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,de[me].width,de[me].height,_e,Te,de[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ze,de[me].width,de[me].height,0,_e,Te,de[me].data);for(let Ne=0;Ne<Xe.length;Ne++){let je=Xe[Ne].image[me].image;Le?He&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,je.width,je.height,_e,Te,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,ze,je.width,je.height,0,_e,Te,je.data)}}else{Le?He&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,_e,Te,de[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ze,_e,Te,de[me]);for(let Ne=0;Ne<Xe.length;Ne++){let je=Xe[Ne];Le?He&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,_e,Te,je.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,ze,_e,Te,je.image[me])}}}f(I)&&v(r.TEXTURE_CUBE_MAP),z.__version=L.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version})(B,A,w):t.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(A,w,B){let F=i.get(A);w!==void 0&&$(F.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&ce(A)},this.setupRenderTarget=function(A){let w=A.texture,B=i.get(A),F=i.get(w);A.addEventListener("dispose",R);let I=A.textures,U=A.isWebGLCubeRenderTarget===!0,b=I.length>1;if(b||(F.__webglTexture===void 0&&(F.__webglTexture=r.createTexture()),F.__version=w.version,a.memory.textures++),U){B.__webglFramebuffer=[];for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[L]=[];for(let z=0;z<w.mipmaps.length;z++)B.__webglFramebuffer[L][z]=r.createFramebuffer()}else B.__webglFramebuffer[L]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let L=0;L<w.mipmaps.length;L++)B.__webglFramebuffer[L]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(b)for(let L=0,z=I.length;L<z;L++){let te=i.get(I[L]);te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&oe(A)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let L=0;L<I.length;L++){let z=I[L];B.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[L]);let te=s.convert(z.format,z.colorSpace),O=s.convert(z.type),Q=y(z.internalFormat,te,O,z.colorSpace,A.isXRRenderTarget===!0),Z=se(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,Q,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,B.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),K(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture),N(r.TEXTURE_CUBE_MAP,w);for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0)for(let z=0;z<w.mipmaps.length;z++)$(B.__webglFramebuffer[L][z],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,z);else $(B.__webglFramebuffer[L],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);f(w)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let L=0,z=I.length;L<z;L++){let te=I[L],O=i.get(te);t.bindTexture(r.TEXTURE_2D,O.__webglTexture),N(r.TEXTURE_2D,te),$(B.__webglFramebuffer,A,te,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),f(te)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,F.__webglTexture),N(L,w),w.mipmaps&&w.mipmaps.length>0)for(let z=0;z<w.mipmaps.length;z++)$(B.__webglFramebuffer[z],A,w,r.COLOR_ATTACHMENT0,L,z);else $(B.__webglFramebuffer,A,w,r.COLOR_ATTACHMENT0,L,0);f(w)&&v(L),t.unbindTexture()}A.depthBuffer&&ce(A)},this.updateRenderTargetMipmap=function(A){let w=A.textures;for(let B=0,F=w.length;B<F;B++){let I=w[B];if(f(I)){let U=_(A),b=i.get(I).__webglTexture;t.bindTexture(U,b),v(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(oe(A)===!1){let w=A.textures,B=A.width,F=A.height,I=r.COLOR_BUFFER_BIT,U=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,b=i.get(A),L=w.length>1;if(L)for(let z=0;z<w.length;z++)t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let z=0;z<w.length;z++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(I|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(I|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,b.__webglColorRenderbuffer[z]);let te=i.get(w[z]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,te,0)}r.blitFramebuffer(0,0,B,F,0,0,B,F,I,r.NEAREST),l===!0&&(fe.length=0,J.length=0,fe.push(r.COLOR_ATTACHMENT0+z),A.depthBuffer&&A.resolveDepthBuffer===!1&&(fe.push(U),J.push(U),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,J)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let z=0;z<w.length;z++){t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,b.__webglColorRenderbuffer[z]);let te=i.get(w[z]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.TEXTURE_2D,te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=$,this.useMultisampledRTT=oe}function Kf(r,e){return{convert:function(t,i=""){let n,s=Be.getTransfer(i);if(t===Bi)return r.UNSIGNED_BYTE;if(t===cc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===hc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===qu)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===ju)return r.BYTE;if(t===Xu)return r.SHORT;if(t===Fs)return r.UNSIGNED_SHORT;if(t===lc)return r.INT;if(t===rn)return r.UNSIGNED_INT;if(t===Jt)return r.FLOAT;if(t===nr)return r.HALF_FLOAT;if(t===Yu)return r.ALPHA;if(t===Zu)return r.RGB;if(t===Qt)return r.RGBA;if(t===Ku)return r.LUMINANCE;if(t===$u)return r.LUMINANCE_ALPHA;if(t===Bs)return r.DEPTH_COMPONENT;if(t===qn)return r.DEPTH_STENCIL;if(t===uc)return r.RED;if(t===dc)return r.RED_INTEGER;if(t===Ju)return r.RG;if(t===pc)return r.RG_INTEGER;if(t===fc)return r.RGBA_INTEGER;if(t===Zr||t===Kr||t===$r||t===Jr)if(s===We){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Zr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Kr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===$r)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Jr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Zr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Kr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===$r)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Jr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Ho||t===Go||t===Vo||t===Wo){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Ho)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Go)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Vo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Wo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===jo||t===Xo||t===qo){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===jo||t===Xo)return s===We?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===qo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Yo||t===Zo||t===Ko||t===$o||t===Jo||t===Qo||t===el||t===tl||t===il||t===nl||t===sl||t===rl||t===al||t===ol){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Yo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Zo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ko)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===$o)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Jo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Qo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===el)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===tl)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===il)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===nl)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===sl)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===rl)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===al)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===ol)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Qr||t===ll||t===cl){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Qr)return s===We?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ll)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===cl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Qu||t===hl||t===ul||t===dl){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Qr)return n.COMPRESSED_RED_RGTC1_EXT;if(t===hl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ul)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===dl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Xn?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Rl=class extends ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},$f={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),v=this._getHandJoint(c,g);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($f)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new vt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Il=class extends Oi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,g=new Cl,f=t.getContextAttributes(),v=null,_=null,y=[],x=[],E=new ne,M=null,R=new ot;R.viewport=new Ge;let C=new ot;C.viewport=new Ge;let D=[R,C],k=new Rl,W=null,G=null;function P(J){let se=x.indexOf(J.inputSource);if(se===-1)return;let oe=y[se];oe!==void 0&&(oe.update(J.inputSource,J.frame,c||a),oe.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",j);for(let J=0;J<y.length;J++){let se=x[J];se!==null&&(x[J]=null,y[J].disconnect(se))}W=null,G=null,g.reset(),e.setRenderTarget(v),p=null,u=null,d=null,n=null,_=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function j(J){for(let se=0;se<J.removed.length;se++){let oe=J.removed[se],he=x.indexOf(oe);he>=0&&(x[he]=null,y[he].disconnect(oe))}for(let se=0;se<J.added.length;se++){let oe=J.added[se],he=x.indexOf(oe);if(he===-1){for(let A=0;A<y.length;A++){if(A>=x.length){x.push(oe),he=A;break}if(x[A]===null){x[A]=oe,he=A;break}}if(he===-1)break}let le=y[he];le&&le.connect(oe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=y[J];return se===void 0&&(se=new Ps,y[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=y[J];return se===void 0&&(se=new Ps,y[J]=se),se.getGripSpace()},this.getHand=function(J){let se=y[J];return se===void 0&&(se=new Ps,y[J]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(v=e.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",N),n.addEventListener("inputsourceschange",j),f.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),n.renderState.layers===void 0){let se={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ei(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let se=null,oe=null,he=null;f.depth&&(he=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=f.stencil?qn:Bs,oe=f.stencil?Xn:rn);let le={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(le),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ei(u.textureWidth,u.textureHeight,{format:Qt,type:Bi,depthTexture:new aa(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),fe.setContext(n),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let q=new S,$=new S;function K(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let se=J.near,oe=J.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),k.near=C.near=R.near=se,k.far=C.far=R.far=oe,W===k.near&&G===k.far||(n.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,G=k.far),R.layers.mask=2|J.layers.mask,C.layers.mask=4|J.layers.mask,k.layers.mask=R.layers.mask|C.layers.mask;let he=J.parent,le=k.cameras;K(k,he);for(let A=0;A<le.length;A++)K(le[A],he);le.length===2?(function(A,w,B){q.setFromMatrixPosition(w.matrixWorld),$.setFromMatrixPosition(B.matrixWorld);let F=q.distanceTo($),I=w.projectionMatrix.elements,U=B.projectionMatrix.elements,b=I[14]/(I[10]-1),L=I[14]/(I[10]+1),z=(I[9]+1)/I[5],te=(I[9]-1)/I[5],O=(I[8]-1)/I[0],Q=(U[8]+1)/U[0],Z=b*O,ie=b*Q,de=F/(-O+Q),ue=de*-O;if(w.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(ue),A.translateZ(de),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),I[10]===-1)A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let _e=b+de,Te=L+de,ze=Z-ue,Le=ie+(F-ue),ye=z*L/Te*_e,He=te*L/Te*_e;A.projectionMatrix.makePerspective(ze,Le,ye,He,_e,Te),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(k,R,C):k.projectionMatrix.copy(R.projectionMatrix),(function(A,w,B){B===null?A.matrix.copy(w.matrixWorld):(A.matrix.copy(B.matrixWorld),A.matrix.invert(),A.matrix.multiply(w.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*$n*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(J,k,he)},this.getCamera=function(){return k},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)};let ce=null,fe=new sd;fe.setAnimationLoop((function(J,se){if(h=se.getViewerPose(c||a),m=se,h!==null){let oe=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let he=!1;oe.length!==k.cameras.length&&(k.cameras.length=0,he=!0);for(let A=0;A<oe.length;A++){let w=oe[A],B=null;if(p!==null)B=p.getViewport(w);else{let I=d.getViewSubImage(u,w);B=I.viewport,A===0&&(e.setRenderTargetTextures(_,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(_))}let F=D[A];F===void 0&&(F=new ot,F.layers.enable(A),F.viewport=new Ge,D[A]=F),F.matrix.fromArray(w.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(w.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(B.x,B.y,B.width,B.height),A===0&&(k.matrix.copy(F.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),he===!0&&k.cameras.push(F)}let le=n.enabledFeatures;if(le&&le.includes("depth-sensing")){let A=d.getDepthInformation(oe[0]);A&&A.isValid&&A.texture&&g.init(e,A,n.renderState)}}for(let oe=0;oe<y.length;oe++){let he=x[oe],le=y[oe];he!==null&&le!==void 0&&le.update(he,se,c||a)}ce&&ce(J,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null})),this.setAnimationLoop=function(J){ce=J},this.dispose=function(){}}},tn=new ri,Jf=new xe;function Qf(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,tn.copy(l),tn.x*=-1,tn.y*=-1,tn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(tn.y*=-1,tn.z*=-1),n.envMapRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(tn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,nd(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function em(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,m){let g=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=m[f];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return m[f]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(f){let v=f.uniforms,_=0,y=16;for(let E=0,M=v.length;E<M;E++){let R=Array.isArray(v[E])?v[E]:[v[E]];for(let C=0,D=R.length;C<D;C++){let k=R[C],W=Array.isArray(k.value)?k.value:[k.value];for(let G=0,P=W.length;G<P;G++){let N=c(W[G]),j=_%y,q=j%N.boundary,$=j+q;_+=q,$!==0&&y-$<N.storage&&(_+=y-$),k.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=N.storage}}}let x=_%y;x>0&&(_+=y-x),f.__size=_,f.__cache={}})(d),p=(function(f){let v=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=v;let _=r.createBuffer(),y=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_})(d),n[d.id]=p,d.addEventListener("dispose",h));let m=u.program;i.updateUBOMapping(d,m);let g=e.render.frame;s[d.id]!==g&&((function(f){let v=n[f.id],_=f.uniforms,y=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let x=0,E=_.length;x<E;x++){let M=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,C=M.length;R<C;R++){let D=M[R];if(l(D,x,R,y)===!0){let k=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],G=0;for(let P=0;P<W.length;P++){let N=W[P],j=c(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,k+G,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var Hs=class{constructor(e={}){let{canvas:t=cp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),g=new Int32Array(4),f=null,v=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=0,this.toneMappingExposure=1;let x=this,E=!1,M=0,R=0,C=null,D=-1,k=null,W=new Ge,G=new Ge,P=null,N=new ge(0),j=0,q=t.width,$=t.height,K=1,ce=null,fe=null,J=new Ge(0,0,q,$),se=new Ge(0,0,q,$),oe=!1,he=new Qn,le=!1,A=!1,w=new xe,B=new xe,F=new S,I=new Ge,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function L(){return C===null?K:1}let z,te,O,Q,Z,ie,de,ue,_e,Te,ze,Le,ye,He,Xe,Qe,me,Ne,je,_n,hr,Wt,ti,Xi,H=i;function ds(T,V){return t.getContext(T,V)}try{let T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Qc,!1),t.addEventListener("webglcontextrestored",eh,!1),t.addEventListener("webglcontextcreationerror",th,!1),H===null){let V="webgl2";if(H=ds(V,T),H===null)throw ds(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function Jc(){z=new Up(H),z.init(),Wt=new Kf(H,z),te=new Ip(H,z,e,Wt),O=new Yf(H,z),te.reverseDepthBuffer&&u&&O.buffers.depth.setReversed(!0),Q=new Bp(H),Z=new Of,ie=new Zf(H,z,O,Z,te,Wt,Q),de=new Lp(x),ue=new Dp(x),_e=new wp(H),ti=new Rp(H,_e),Te=new Np(H,_e,Q,ti),ze=new zp(H,Te,_e,Q),je=new Op(H,te,ie),Qe=new Pp(Z),Le=new Bf(x,de,ue,z,te,ti,Qe),ye=new Qf(x,Z),He=new kf,Xe=new jf(z),Ne=new Ap(x,de,ue,O,ze,p,l),me=new Xf(x,ze,te),Xi=new em(H,Q,te,O),_n=new Cp(H,z,Q),hr=new Fp(H,z,Q),Q.programs=Le.programs,x.capabilities=te,x.extensions=z,x.properties=Z,x.renderLists=He,x.shadowMap=me,x.state=O,x.info=Q}Jc();let mt=new Il(x,H);function Qc(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function eh(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Q.autoReset,V=me.enabled,Y=me.autoUpdate,ee=me.needsUpdate,X=me.type;Jc(),Q.autoReset=T,me.enabled=V,me.autoUpdate=Y,me.needsUpdate=ee,me.type=X}function th(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ih(T){let V=T.target;V.removeEventListener("dispose",ih),(function(Y){(function(ee){let X=Z.get(ee).programs;X!==void 0&&(X.forEach((function(re){Le.releaseProgram(re)})),ee.isShaderMaterial&&Le.releaseShaderCache(ee))})(Y),Z.remove(Y)})(V)}function nh(T,V,Y){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=1,T.needsUpdate=!0,dr(T,V,Y),T.side=0,T.needsUpdate=!0,dr(T,V,Y),T.side=2):dr(T,V,Y)}this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(q,$,!1))},this.getSize=function(T){return T.set(q,$)},this.setSize=function(T,V,Y=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(q=T,$=V,t.width=Math.floor(T*K),t.height=Math.floor(V*K),Y===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V))},this.getDrawingBufferSize=function(T){return T.set(q*K,$*K).floor()},this.setDrawingBufferSize=function(T,V,Y){q=T,$=V,K=Y,t.width=Math.floor(T*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(W)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,V,Y,ee){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,V,Y,ee),O.viewport(W.copy(J).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,V,Y,ee){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,V,Y,ee),O.scissor(G.copy(se).multiplyScalar(K).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(T){O.setScissorTest(oe=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(T=!0,V=!0,Y=!0){let ee=0;if(T){let X=!1;if(C!==null){let re=C.texture.format;X=re===fc||re===pc||re===dc}if(X){let re=C.texture.type,pe=re===Bi||re===rn||re===Fs||re===Xn||re===cc||re===hc,ve=Ne.getClearColor(),Me=Ne.getClearAlpha(),Ae=ve.r,Ce=ve.g,Se=ve.b;pe?(m[0]=Ae,m[1]=Ce,m[2]=Se,m[3]=Me,H.clearBufferuiv(H.COLOR,0,m)):(g[0]=Ae,g[1]=Ce,g[2]=Se,g[3]=Me,H.clearBufferiv(H.COLOR,0,g))}else ee|=H.COLOR_BUFFER_BIT}V&&(ee|=H.DEPTH_BUFFER_BIT),Y&&(ee|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Qc,!1),t.removeEventListener("webglcontextrestored",eh,!1),t.removeEventListener("webglcontextcreationerror",th,!1),He.dispose(),Xe.dispose(),Z.dispose(),de.dispose(),ue.dispose(),ze.dispose(),ti.dispose(),Xi.dispose(),Le.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",sh),mt.removeEventListener("sessionend",rh),qi.stop()},this.renderBufferDirect=function(T,V,Y,ee,X,re){V===null&&(V=U);let pe=X.isMesh&&X.matrixWorld.determinant()<0,ve=(function(Oe,Et,yt,Pe,we){Et.isScene!==!0&&(Et=U),ie.resetTextureUnits();let jt=Et.fog,qa=Pe.isMeshStandardMaterial?Et.environment:null,ps=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:wt,yn=(Pe.isMeshStandardMaterial?ue:de).get(Pe.envMap||qa),Ya=Pe.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,Za=!!yt.attributes.tangent&&(!!Pe.normalMap||Pe.anisotropy>0),Ka=!!yt.morphAttributes.position,wi=!!yt.morphAttributes.normal,Rd=!!yt.morphAttributes.color,uh=0;Pe.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(uh=x.toneMapping));let dh=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,Cd=dh!==void 0?dh.length:0,Fe=Z.get(Pe),Id=v.state.lights;if(le===!0&&(A===!0||Oe!==k)){let Ot=Oe===k&&Pe.id===D;Qe.setState(Pe,Oe,Ot)}let Xt=!1;Pe.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Id.state.version||Fe.outputColorSpace!==ps||we.isBatchedMesh&&Fe.batching===!1?Xt=!0:we.isBatchedMesh||Fe.batching!==!0?we.isBatchedMesh&&Fe.batchingColor===!0&&we.colorTexture===null||we.isBatchedMesh&&Fe.batchingColor===!1&&we.colorTexture!==null||we.isInstancedMesh&&Fe.instancing===!1?Xt=!0:we.isInstancedMesh||Fe.instancing!==!0?we.isSkinnedMesh&&Fe.skinning===!1?Xt=!0:we.isSkinnedMesh||Fe.skinning!==!0?we.isInstancedMesh&&Fe.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Fe.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Fe.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Fe.instancingMorph===!1&&we.morphTexture!==null||Fe.envMap!==yn||Pe.fog===!0&&Fe.fog!==jt?Xt=!0:Fe.numClippingPlanes===void 0||Fe.numClippingPlanes===Qe.numPlanes&&Fe.numIntersection===Qe.numIntersection?(Fe.vertexAlphas!==Ya||Fe.vertexTangents!==Za||Fe.morphTargets!==Ka||Fe.morphNormals!==wi||Fe.morphColors!==Rd||Fe.toneMapping!==uh||Fe.morphTargetsCount!==Cd)&&(Xt=!0):Xt=!0:Xt=!0:Xt=!0:Xt=!0:(Xt=!0,Fe.__version=Pe.version);let Yi=Fe.currentProgram;Xt===!0&&(Yi=dr(Pe,Et,we));let ph=!1,fs=!1,$a=!1,at=Yi.getUniforms(),Ei=Fe.uniforms;if(O.useProgram(Yi.program)&&(ph=!0,fs=!0,$a=!0),Pe.id!==D&&(D=Pe.id,fs=!0),ph||k!==Oe){O.buffers.depth.getReversed()?(w.copy(Oe.projectionMatrix),(function(Zi){let Je=Zi.elements;Je[2]=.5*Je[2]+.5*Je[3],Je[6]=.5*Je[6]+.5*Je[7],Je[10]=.5*Je[10]+.5*Je[11],Je[14]=.5*Je[14]+.5*Je[15]})(w),(function(Zi){let Je=Zi.elements;Je[11]===-1?(Je[10]=-Je[10]-1,Je[14]=-Je[14]):(Je[10]=-Je[10],Je[14]=1-Je[14])})(w),at.setValue(H,"projectionMatrix",w)):at.setValue(H,"projectionMatrix",Oe.projectionMatrix),at.setValue(H,"viewMatrix",Oe.matrixWorldInverse);let Ot=at.map.cameraPosition;Ot!==void 0&&Ot.setValue(H,F.setFromMatrixPosition(Oe.matrixWorld)),te.logarithmicDepthBuffer&&at.setValue(H,"logDepthBufFC",2/(Math.log(Oe.far+1)/Math.LN2)),(Pe.isMeshPhongMaterial||Pe.isMeshToonMaterial||Pe.isMeshLambertMaterial||Pe.isMeshBasicMaterial||Pe.isMeshStandardMaterial||Pe.isShaderMaterial)&&at.setValue(H,"isOrthographic",Oe.isOrthographicCamera===!0),k!==Oe&&(k=Oe,fs=!0,$a=!0)}if(we.isSkinnedMesh){at.setOptional(H,we,"bindMatrix"),at.setOptional(H,we,"bindMatrixInverse");let Ot=we.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),at.setValue(H,"boneTexture",Ot.boneTexture,ie))}we.isBatchedMesh&&(at.setOptional(H,we,"batchingTexture"),at.setValue(H,"batchingTexture",we._matricesTexture,ie),at.setOptional(H,we,"batchingIdTexture"),at.setValue(H,"batchingIdTexture",we._indirectTexture,ie),at.setOptional(H,we,"batchingColorTexture"),we._colorsTexture!==null&&at.setValue(H,"batchingColorTexture",we._colorsTexture,ie));let Ja=yt.morphAttributes;Ja.position===void 0&&Ja.normal===void 0&&Ja.color===void 0||je.update(we,yt,Yi),(fs||Fe.receiveShadow!==we.receiveShadow)&&(Fe.receiveShadow=we.receiveShadow,at.setValue(H,"receiveShadow",we.receiveShadow)),Pe.isMeshGouraudMaterial&&Pe.envMap!==null&&(Ei.envMap.value=yn,Ei.flipEnvMap.value=yn.isCubeTexture&&yn.isRenderTargetTexture===!1?-1:1),Pe.isMeshStandardMaterial&&Pe.envMap===null&&Et.environment!==null&&(Ei.envMapIntensity.value=Et.environmentIntensity),fs&&(at.setValue(H,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&(qt=$a,(ii=Ei).ambientLightColor.needsUpdate=qt,ii.lightProbe.needsUpdate=qt,ii.directionalLights.needsUpdate=qt,ii.directionalLightShadows.needsUpdate=qt,ii.pointLights.needsUpdate=qt,ii.pointLightShadows.needsUpdate=qt,ii.spotLights.needsUpdate=qt,ii.spotLightShadows.needsUpdate=qt,ii.rectAreaLights.needsUpdate=qt,ii.hemisphereLights.needsUpdate=qt),jt&&Pe.fog===!0&&ye.refreshFogUniforms(Ei,jt),ye.refreshMaterialUniforms(Ei,Pe,K,$,v.state.transmissionRenderTarget[Oe.id]),Vn.upload(H,ch(Fe),Ei,ie));var ii,qt;if(Pe.isShaderMaterial&&Pe.uniformsNeedUpdate===!0&&(Vn.upload(H,ch(Fe),Ei,ie),Pe.uniformsNeedUpdate=!1),Pe.isSpriteMaterial&&at.setValue(H,"center",we.center),at.setValue(H,"modelViewMatrix",we.modelViewMatrix),at.setValue(H,"normalMatrix",we.normalMatrix),at.setValue(H,"modelMatrix",we.matrixWorld),Pe.isShaderMaterial||Pe.isRawShaderMaterial){let Ot=Pe.uniformsGroups;for(let Zi=0,Je=Ot.length;Zi<Je;Zi++){let fh=Ot[Zi];Xi.update(fh,Yi),Xi.bind(fh,Yi)}}return Yi})(T,V,Y,ee,X);O.setMaterial(ee,pe);let Me=Y.index,Ae=1;if(ee.wireframe===!0){if(Me=Te.getWireframeAttribute(Y),Me===void 0)return;Ae=2}let Ce=Y.drawRange,Se=Y.attributes.position,De=Ce.start*Ae,nt=(Ce.start+Ce.count)*Ae;re!==null&&(De=Math.max(De,re.start*Ae),nt=Math.min(nt,(re.start+re.count)*Ae)),Me!==null?(De=Math.max(De,0),nt=Math.min(nt,Me.count)):Se!=null&&(De=Math.max(De,0),nt=Math.min(nt,Se.count));let qe=nt-De;if(qe<0||qe===1/0)return;let ct;ti.setup(X,ee,ve,Y,Me);let $e=_n;if(Me!==null&&(ct=_e.get(Me),$e=hr,$e.setIndex(ct)),X.isMesh)ee.wireframe===!0?(O.setLineWidth(ee.wireframeLinewidth*L()),$e.setMode(H.LINES)):$e.setMode(H.TRIANGLES);else if(X.isLine){let Oe=ee.linewidth;Oe===void 0&&(Oe=1),O.setLineWidth(Oe*L()),X.isLineSegments?$e.setMode(H.LINES):X.isLineLoop?$e.setMode(H.LINE_LOOP):$e.setMode(H.LINE_STRIP)}else X.isPoints?$e.setMode(H.POINTS):X.isSprite&&$e.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)$e.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))$e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Oe=X._multiDrawStarts,Et=X._multiDrawCounts,yt=X._multiDrawCount,Pe=Me?_e.get(Me).bytesPerElement:1,we=Z.get(ee).currentProgram.getUniforms();for(let jt=0;jt<yt;jt++)we.setValue(H,"_gl_DrawID",jt),$e.render(Oe[jt]/Pe,Et[jt])}else if(X.isInstancedMesh)$e.renderInstances(De,qe,X.count);else if(Y.isInstancedBufferGeometry){let Oe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,Oe);$e.renderInstances(De,qe,Et)}else $e.render(De,qe)},this.compile=function(T,V,Y=null){Y===null&&(Y=T),v=Xe.get(Y),v.init(V),y.push(v),Y.traverseVisible((function(X){X.isLight&&X.layers.test(V.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))})),T!==Y&&T.traverseVisible((function(X){X.isLight&&X.layers.test(V.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))})),v.setupLights();let ee=new Set;return T.traverse((function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let re=X.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){let ve=re[pe];nh(ve,Y,X),ee.add(ve)}else nh(re,Y,X),ee.add(re)})),y.pop(),v=null,ee},this.compileAsync=function(T,V,Y=null){let ee=this.compile(T,V,Y);return new Promise((X=>{function re(){ee.forEach((function(pe){Z.get(pe).currentProgram.isReady()&&ee.delete(pe)})),ee.size!==0?setTimeout(re,10):X(T)}z.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)}))};let ja=null;function sh(){qi.stop()}function rh(){qi.start()}let qi=new sd;function Xa(T,V,Y,ee){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||he.intersectsSprite(T)){ee&&I.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B);let re=ze.update(T),pe=T.material;pe.visible&&f.push(T,re,pe,Y,I.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||he.intersectsObject(T))){let re=ze.update(T),pe=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),I.copy(T.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),I.copy(re.boundingSphere.center)),I.applyMatrix4(T.matrixWorld).applyMatrix4(B)),Array.isArray(pe)){let ve=re.groups;for(let Me=0,Ae=ve.length;Me<Ae;Me++){let Ce=ve[Me],Se=pe[Ce.materialIndex];Se&&Se.visible&&f.push(T,re,Se,Y,I.z,Ce)}}else pe.visible&&f.push(T,re,pe,Y,I.z,null)}}let X=T.children;for(let re=0,pe=X.length;re<pe;re++)Xa(X[re],V,Y,ee)}function ah(T,V,Y,ee){let X=T.opaque,re=T.transmissive,pe=T.transparent;v.setupLightsView(Y),le===!0&&Qe.setGlobalState(x.clippingPlanes,Y),ee&&O.viewport(W.copy(ee)),X.length>0&&ur(X,V,Y),re.length>0&&ur(re,V,Y),pe.length>0&&ur(pe,V,Y),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function oh(T,V,Y,ee){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ee.id]===void 0&&(v.state.transmissionRenderTarget[ee.id]=new ei(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?nr:Bi,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace}));let X=v.state.transmissionRenderTarget[ee.id],re=ee.viewport||W;X.setSize(re.z,re.w);let pe=x.getRenderTarget();x.setRenderTarget(X),x.getClearColor(N),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),b&&Ne.render(Y);let ve=x.toneMapping;x.toneMapping=0;let Me=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),v.setupLightsView(ee),le===!0&&Qe.setGlobalState(x.clippingPlanes,ee),ur(T,Y,ee),ie.updateMultisampleRenderTarget(X),ie.updateRenderTargetMipmap(X),z.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ce=0,Se=V.length;Ce<Se;Ce++){let De=V[Ce],nt=De.object,qe=De.geometry,ct=De.material,$e=De.group;if(ct.side===2&&nt.layers.test(ee.layers)){let Oe=ct.side;ct.side=1,ct.needsUpdate=!0,lh(nt,Y,ee,qe,ct,$e),ct.side=Oe,ct.needsUpdate=!0,Ae=!0}}Ae===!0&&(ie.updateMultisampleRenderTarget(X),ie.updateRenderTargetMipmap(X))}x.setRenderTarget(pe),x.setClearColor(N,j),Me!==void 0&&(ee.viewport=Me),x.toneMapping=ve}function ur(T,V,Y){let ee=V.isScene===!0?V.overrideMaterial:null;for(let X=0,re=T.length;X<re;X++){let pe=T[X],ve=pe.object,Me=pe.geometry,Ae=ee===null?pe.material:ee,Ce=pe.group;ve.layers.test(Y.layers)&&lh(ve,V,Y,Me,Ae,Ce)}}function lh(T,V,Y,ee,X,re){T.onBeforeRender(x,V,Y,ee,X,re),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(x,V,Y,ee,T,re),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,x.renderBufferDirect(Y,V,ee,X,T,re),X.side=0,X.needsUpdate=!0,x.renderBufferDirect(Y,V,ee,X,T,re),X.side=2):x.renderBufferDirect(Y,V,ee,X,T,re),T.onAfterRender(x,V,Y,ee,X,re)}function dr(T,V,Y){V.isScene!==!0&&(V=U);let ee=Z.get(T),X=v.state.lights,re=v.state.shadowsArray,pe=X.state.version,ve=Le.getParameters(T,X.state,re,V,Y),Me=Le.getProgramCacheKey(ve),Ae=ee.programs;ee.environment=T.isMeshStandardMaterial?V.environment:null,ee.fog=V.fog,ee.envMap=(T.isMeshStandardMaterial?ue:de).get(T.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",ih),Ae=new Map,ee.programs=Ae);let Ce=Ae.get(Me);if(Ce!==void 0){if(ee.currentProgram===Ce&&ee.lightsStateVersion===pe)return hh(T,ve),Ce}else ve.uniforms=Le.getUniforms(T),T.onBeforeCompile(ve,x),Ce=Le.acquireProgram(ve,Me),Ae.set(Me,Ce),ee.uniforms=ve.uniforms;let Se=ee.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Se.clippingPlanes=Qe.uniform),hh(T,ve),ee.needsLights=(function(De){return De.isMeshLambertMaterial||De.isMeshToonMaterial||De.isMeshPhongMaterial||De.isMeshStandardMaterial||De.isShadowMaterial||De.isShaderMaterial&&De.lights===!0})(T),ee.lightsStateVersion=pe,ee.needsLights&&(Se.ambientLightColor.value=X.state.ambient,Se.lightProbe.value=X.state.probe,Se.directionalLights.value=X.state.directional,Se.directionalLightShadows.value=X.state.directionalShadow,Se.spotLights.value=X.state.spot,Se.spotLightShadows.value=X.state.spotShadow,Se.rectAreaLights.value=X.state.rectArea,Se.ltc_1.value=X.state.rectAreaLTC1,Se.ltc_2.value=X.state.rectAreaLTC2,Se.pointLights.value=X.state.point,Se.pointLightShadows.value=X.state.pointShadow,Se.hemisphereLights.value=X.state.hemi,Se.directionalShadowMap.value=X.state.directionalShadowMap,Se.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Se.spotShadowMap.value=X.state.spotShadowMap,Se.spotLightMatrix.value=X.state.spotLightMatrix,Se.spotLightMap.value=X.state.spotLightMap,Se.pointShadowMap.value=X.state.pointShadowMap,Se.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Ce,ee.uniformsList=null,Ce}function ch(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Vn.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function hh(T,V){let Y=Z.get(T);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}qi.setAnimationLoop((function(T){ja&&ja(T)})),typeof self!="undefined"&&qi.setContext(self),this.setAnimationLoop=function(T){ja=T,mt.setAnimationLoop(T),T===null?qi.stop():qi.start()},mt.addEventListener("sessionstart",sh),mt.addEventListener("sessionend",rh),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,V,C),v=Xe.get(T,y.length),v.init(V),y.push(v),B.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),he.setFromProjectionMatrix(B),A=this.localClippingEnabled,le=Qe.init(this.clippingPlanes,A),f=He.get(T,_.length),f.init(),_.push(f),mt.enabled===!0&&mt.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&Xa(re,V,-1/0,x.sortObjects)}Xa(T,V,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(ce,fe),b=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,b&&Ne.addToRenderList(f,T),this.info.render.frame++,le===!0&&Qe.beginShadows();let Y=v.state.shadowsArray;me.render(Y,T,V),le===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=f.opaque,X=f.transmissive;if(v.setupLights(),V.isArrayCamera){let re=V.cameras;if(X.length>0)for(let pe=0,ve=re.length;pe<ve;pe++)oh(ee,X,T,re[pe]);b&&Ne.render(T);for(let pe=0,ve=re.length;pe<ve;pe++){let Me=re[pe];ah(f,T,Me,Me.viewport)}}else X.length>0&&oh(ee,X,T,V),b&&Ne.render(T),ah(f,T,V);C!==null&&(ie.updateMultisampleRenderTarget(C),ie.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,V),ti.resetDefaultState(),D=-1,k=null,y.pop(),y.length>0?(v=y[y.length-1],le===!0&&Qe.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,_.pop(),f=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,V,Y){Z.get(T.texture).__webglTexture=V,Z.get(T.depthTexture).__webglTexture=Y;let ee=Z.get(T);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Y===void 0,ee.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){let Y=Z.get(T);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,Y=0){C=T,M=V,R=Y;let ee=!0,X=null,re=!1,pe=!1;if(T){let ve=Z.get(T);if(ve.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(H.FRAMEBUFFER,null),ee=!1;else if(ve.__webglFramebuffer===void 0)ie.setupRenderTarget(T);else if(ve.__hasExternalTextures)ie.rebindTextures(T,Z.get(T.texture).__webglTexture,Z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ce=T.depthTexture;if(ve.__boundDepthTexture!==Ce){if(Ce!==null&&Z.has(Ce)&&(T.width!==Ce.image.width||T.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);let Ae=Z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(X=Array.isArray(Ae[V])?Ae[V][Y]:Ae[V],re=!0):X=T.samples>0&&ie.useMultisampledRTT(T)===!1?Z.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[Y]:Ae,W.copy(T.viewport),G.copy(T.scissor),P=T.scissorTest}else W.copy(J).multiplyScalar(K).floor(),G.copy(se).multiplyScalar(K).floor(),P=oe;if(O.bindFramebuffer(H.FRAMEBUFFER,X)&&ee&&O.drawBuffers(T,X),O.viewport(W),O.scissor(G),O.setScissorTest(P),re){let ve=Z.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,ve.__webglTexture,Y)}else if(pe){let ve=Z.get(T.texture),Me=V||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,ve.__webglTexture,Y||0,Me)}D=-1},this.readRenderTargetPixels=function(T,V,Y,ee,X,re,pe){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){O.bindFramebuffer(H.FRAMEBUFFER,ve);try{let Me=T.texture,Ae=Me.format,Ce=Me.type;if(!te.textureFormatReadable(Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=T.width-ee&&Y>=0&&Y<=T.height-X&&H.readPixels(V,Y,ee,X,Wt.convert(Ae),Wt.convert(Ce),re)}finally{let Me=C!==null?Z.get(C).__webglFramebuffer:null;O.bindFramebuffer(H.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(T,V,Y,ee,X,re,pe){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){let Me=T.texture,Ae=Me.format,Ce=Me.type;if(!te.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-ee&&Y>=0&&Y<=T.height-X){O.bindFramebuffer(H.FRAMEBUFFER,ve);let Se=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.bufferData(H.PIXEL_PACK_BUFFER,re.byteLength,H.STREAM_READ),H.readPixels(V,Y,ee,X,Wt.convert(Ae),Wt.convert(Ce),0);let De=C!==null?Z.get(C).__webglFramebuffer:null;O.bindFramebuffer(H.FRAMEBUFFER,De);let nt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await(function(qe,ct,$e){return new Promise((function(Oe,Et){setTimeout((function yt(){switch(qe.clientWaitSync(ct,qe.SYNC_FLUSH_COMMANDS_BIT,0)){case qe.WAIT_FAILED:Et();break;case qe.TIMEOUT_EXPIRED:setTimeout(yt,$e);break;default:Oe()}}),$e)}))})(H,nt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Se),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,re),H.deleteBuffer(Se),H.deleteSync(nt),re}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,Y=0){T.isTexture!==!0&&(Rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);let ee=Math.pow(2,-Y),X=Math.floor(T.image.width*ee),re=Math.floor(T.image.height*ee),pe=V!==null?V.x:0,ve=V!==null?V.y:0;ie.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,pe,ve,X,re),O.unbindTexture()},this.copyTextureToTexture=function(T,V,Y=null,ee=null,X=0){let re,pe,ve,Me,Ae,Ce,Se,De,nt;T.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,T=arguments[1],V=arguments[2],X=arguments[3]||0,Y=null);let qe=T.isCompressedTexture?T.mipmaps[X]:T.image;Y!==null?(re=Y.max.x-Y.min.x,pe=Y.max.y-Y.min.y,ve=Y.isBox3?Y.max.z-Y.min.z:1,Me=Y.min.x,Ae=Y.min.y,Ce=Y.isBox3?Y.min.z:0):(re=qe.width,pe=qe.height,ve=qe.depth||1,Me=0,Ae=0,Ce=0),ee!==null?(Se=ee.x,De=ee.y,nt=ee.z):(Se=0,De=0,nt=0);let ct=Wt.convert(V.format),$e=Wt.convert(V.type),Oe;V.isData3DTexture?(ie.setTexture3D(V,0),Oe=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ie.setTexture2DArray(V,0),Oe=H.TEXTURE_2D_ARRAY):(ie.setTexture2D(V,0),Oe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Et=H.getParameter(H.UNPACK_ROW_LENGTH),yt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Pe=H.getParameter(H.UNPACK_SKIP_PIXELS),we=H.getParameter(H.UNPACK_SKIP_ROWS),jt=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,qe.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qe.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Me),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ae),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ce);let qa=T.isDataArrayTexture||T.isData3DTexture,ps=V.isDataArrayTexture||V.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let yn=Z.get(T),Ya=Z.get(V),Za=Z.get(yn.__renderTarget),Ka=Z.get(Ya.__renderTarget);O.bindFramebuffer(H.READ_FRAMEBUFFER,Za.__webglFramebuffer),O.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let wi=0;wi<ve;wi++)qa&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Z.get(T).__webglTexture,X,Ce+wi),T.isDepthTexture?(ps&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Z.get(V).__webglTexture,X,nt+wi),H.blitFramebuffer(Me,Ae,re,pe,Se,De,re,pe,H.DEPTH_BUFFER_BIT,H.NEAREST)):ps?H.copyTexSubImage3D(Oe,X,Se,De,nt+wi,Me,Ae,re,pe):H.copyTexSubImage2D(Oe,X,Se,De,nt+wi,Me,Ae,re,pe);O.bindFramebuffer(H.READ_FRAMEBUFFER,null),O.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ps?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Oe,X,Se,De,nt,re,pe,ve,ct,$e,qe.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,X,Se,De,nt,re,pe,ve,ct,qe.data):H.texSubImage3D(Oe,X,Se,De,nt,re,pe,ve,ct,$e,qe):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,X,Se,De,re,pe,ct,$e,qe.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,X,Se,De,qe.width,qe.height,ct,qe.data):H.texSubImage2D(H.TEXTURE_2D,X,Se,De,re,pe,ct,$e,qe);H.pixelStorei(H.UNPACK_ROW_LENGTH,Et),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Pe),H.pixelStorei(H.UNPACK_SKIP_ROWS,we),H.pixelStorei(H.UNPACK_SKIP_IMAGES,jt),X===0&&V.generateMipmaps&&H.generateMipmap(Oe),O.unbindTexture()},this.copyTextureToTexture3D=function(T,V,Y=null,ee=null,X=0){return T.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,ee=arguments[1]||null,T=arguments[2],V=arguments[3],X=arguments[4]||0),Rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,V,Y,ee,X)},this.initRenderTarget=function(T){Z.get(T).__webglFramebuffer===void 0&&ie.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ie.setTextureCube(T,0):T.isData3DTexture?ie.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ie.setTexture2DArray(T,0):ie.setTexture2D(T,0),O.unbindTexture()},this.resetState=function(){M=0,R=0,C=null,O.reset(),ti.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Be._getDrawingBufferColorSpace(e),t.unpackColorSpace=Be._getUnpackColorSpace()}},Gs=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vs=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=kt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},At=new S,on=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$t(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$t(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$t(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$t(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$t(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends Ut{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dn,Ms=new S,Un=new S,Nn=new S,Fn=new ne,bs=new ne,cd=new xe,Dr=new S,Ss=new S,Ur=new S,pu=new ne,Ao=new ne,fu=new ne,oa=class extends Ke{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Dn===void 0){Dn=new ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new is(t,5);Dn.setIndex([0,1,2,0,2,3]),Dn.setAttribute("position",new on(i,3,0,!1)),Dn.setAttribute("uv",new on(i,2,3,!1))}this.geometry=Dn,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Un.setFromMatrixScale(this.matrixWorld),cd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Un.multiplyScalar(-Nn.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Nr(Dr.set(-.5,-.5,0),Nn,a,Un,n,s),Nr(Ss.set(.5,-.5,0),Nn,a,Un,n,s),Nr(Ur.set(.5,.5,0),Nn,a,Un,n,s),pu.set(0,0),Ao.set(1,0),fu.set(1,1);let o=e.ray.intersectTriangle(Dr,Ss,Ur,!1,Ms);if(o===null&&(Nr(Ss.set(-.5,.5,0),Nn,a,Un,n,s),Ao.set(0,1),o=e.ray.intersectTriangle(Dr,Ur,Ss,!1,Ms),o===null))return;let l=e.ray.origin.distanceTo(Ms);l<e.near||l>e.far||t.push({distance:l,point:Ms.clone(),uv:mi.getInterpolation(Ms,Dr,Ss,Ur,pu,Ao,fu,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Nr(r,e,t,i,n,s){Fn.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(bs.x=s*Fn.x-n*Fn.y,bs.y=n*Fn.x+s*Fn.y):bs.copy(Fn),r.copy(e),r.x+=bs.x,r.y+=bs.y,r.applyMatrix4(cd)}var Ym=new S,Zm=new S;var mu=new S,gu=new Ge,vu=new Ge,tm=new S,_u=new xe,Fr=new S,Ro=new Dt,yu=new xe,Co=new an,la=class extends Ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Fr),this.boundingBox.expandByPoint(Fr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Fr),this.boundingSphere.expandByPoint(Fr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1&&(yu.copy(n).invert(),Co.copy(e.ray).applyMatrix4(yu),this.boundingBox!==null&&Co.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Co)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ge,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;gu.fromBufferAttribute(n.attributes.skinIndex,e),vu.fromBufferAttribute(n.attributes.skinWeight,e),mu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=vu.getComponent(s);if(a!==0){let o=gu.getComponent(s);_u.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(tm.copy(mu).applyMatrix4(_u),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},js=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},ca=class extends vt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xu=new xe,im=new xe,ha=class r{constructor(e=[],t=[]){this.uuid=kt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new xe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:im;xu.multiplyMatrices(o,t[s]),xu.toArray(i,16*s)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ca(t,e,e,Qt,Jt);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new js),this.bones.push(a),this.boneInverses.push(new xe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},ln=class extends st{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bn=new xe,Mu=new xe,Br=[],bu=new Lt,nm=new xe,Ts=new Ee,ws=new Dt,ki=class extends Ee{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ln(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bn),bu.copy(e.boundingBox).applyMatrix4(Bn),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bn),ws.copy(e.boundingSphere).applyMatrix4(Bn),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),e.ray.intersectsSphere(ws)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Bn),Mu.multiplyMatrices(i,Bn),Ts.matrixWorld=Mu,Ts.raycast(e,Br);for(let a=0,o=Br.length;a<o;a++){let l=Br[a];l.instanceId=s,l.object=this,t.push(l)}Br.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ln(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(n*this.count),n,this.count,uc,Jt));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Km=new xe,$m=new ge(1,1,1),Jm=new Qn,Qm=new Lt,eg=new Dt,tg=new S,ig=new S,ng=new S,sg=new Pl,rg=new Ee;var Hi=class extends Ut{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ua=new S,da=new S,Su=new xe,Es=new an,Or=new Dt,Io=new S,Tu=new S,_i=class extends Ke{constructor(e=new ke,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)ua.fromBufferAttribute(t,n-1),da.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ua.distanceTo(da);e.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(n),Or.radius+=s,e.ray.intersectsSphere(Or)===!1)return;Su.copy(n).invert(),Es.copy(e.ray).applyMatrix4(Su);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=u,g=p-1;m<g;m+=c){let f=h.getX(m),v=h.getX(m+1),_=zr(this,e,Es,l,f,v);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(u),f=zr(this,e,Es,l,m,g);f&&t.push(f)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,g=p-1;m<g;m+=c){let f=zr(this,e,Es,l,m,m+1);f&&t.push(f)}if(this.isLineLoop){let m=zr(this,e,Es,l,p-1,u);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function zr(r,e,t,i,n,s){let a=r.geometry.attributes.position;if(ua.fromBufferAttribute(a,n),da.fromBufferAttribute(a,s),t.distanceSqToSegment(ua,da,Io,Tu)>i)return;Io.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(Io);return o<e.near||o>e.far?void 0:{distance:o,point:Tu.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var wu=new S,Eu=new S,pa=class extends _i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)wu.fromBufferAttribute(t,n),Eu.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+wu.distanceTo(Eu);e.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends _i{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},cn=class extends Ut{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Au=new xe,Ll=new an,kr=new Dt,Hr=new S,ns=class extends Ke{constructor(e=new ke,t=new cn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere),kr.applyMatrix4(n),kr.radius+=s,e.ray.intersectsSphere(kr)===!1)return;Au.copy(n).invert(),Ll.copy(e.ray).applyMatrix4(Au);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);Hr.fromBufferAttribute(h,p),Ru(Hr,p,l,n,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)Hr.fromBufferAttribute(h,d),Ru(Hr,d,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Ru(r,e,t,i,n,s,a){let o=Ll.distanceSqToPoint(r);if(o<t){let l=new S;Ll.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var li=class extends vt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ne:new S);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new S,n=[],s=[],a=[],o=new S,l=new xe;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new S)}s[0]=new S,a[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ht(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xs=class extends Gt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dl=class extends Xs{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,n(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Gr=new S,Po=new gc,Lo=new gc,Do=new gc,Ul=class extends Gt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new S){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Gr.subVectors(n[0],n[1]).add(n[0]),o=Gr);let d=n[c%s],u=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Gr.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),Po.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,m,g,f),Lo.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,m,g,f),Do.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,m,g,f)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),Lo.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Do.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(Po.calc(h),Lo.calc(h),Do.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new S().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function Ls(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function Ds(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var ma=class extends Gt{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ds(e,n.x,s.x,a.x,o.x),Ds(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends Gt{constructor(e=new S,t=new S,i=new S,n=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ds(e,n.x,s.x,a.x,o.x),Ds(e,n.y,s.y,a.y,o.y),Ds(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Gt{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Gt{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Gt{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Ls(e,n.x,s.x,a.x),Ls(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Gt{constructor(e=new S,t=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Ls(e,n.x,s.x,a.x),Ls(e,n.y,s.y,a.y),Ls(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Gt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Cu(o,l.x,c.x,h.x,d.x),Cu(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},xa=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Ul,CubicBezierCurve:ma,CubicBezierCurve3:Nl,EllipseCurve:Xs,LineCurve:ga,LineCurve3:Fl,QuadraticBezierCurve:va,QuadraticBezierCurve3:_a,SplineCurve:ya}),Bl=class extends Gt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new xa[n.type]().fromJSON(n))}return this}},qs=class extends Bl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ga(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new va(this.currentPoint.clone(),new ne(e,t),new ne(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new ma(this.currentPoint.clone(),new ne(e,t),new ne(i,n),new ne(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new Xs(e,t,i,n,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class r extends ke{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ht(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new S,u=new ne,p=new S,m=new S,g=new S,f=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-f,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,p.x=1*v,p.y=-f,p.z=0*v,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let _=0;_<=t;_++){let y=i+_*h*n,x=Math.sin(y),E=Math.cos(y);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*x,d.y=e[M].y,d.z=e[M].x*E,a.push(d.x,d.y,d.z),u.x=_/t,u.y=M/(e.length-1),o.push(u.x,u.y);let R=l[3*M+0]*x,C=l[3*M+1],D=l[3*M+0]*E;c.push(R,C,D)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,E=x,M=x+e.length,R=x+e.length+1,C=x+1;s.push(E,M,C),s.push(R,C,M)}this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ol=class r extends Ma{constructor(e=1,t=1,i=4,n=8){let s=new qs;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},ss=class r extends ke{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new S,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rs=class r extends ke{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,g=[],f=i/2,v=0;function _(y){let x=m,E=new ne,M=new S,R=0,C=y===!0?e:t,D=y===!0?1:-1;for(let W=1;W<=n;W++)d.push(0,f*D,0),u.push(0,D,0),p.push(.5,.5),m++;let k=m;for(let W=0;W<=n;W++){let G=W/n*l+o,P=Math.cos(G),N=Math.sin(G);M.x=C*N,M.y=f*D,M.z=C*P,d.push(M.x,M.y,M.z),u.push(0,D,0),E.x=.5*P+.5,E.y=.5*N*D+.5,p.push(E.x,E.y),m++}for(let W=0;W<n;W++){let G=x+W,P=k+W;y===!0?h.push(P,P+1,G):h.push(P+1,P,G),R+=3}c.addGroup(v,R,y===!0?1:2),v+=R}(function(){let y=new S,x=new S,E=0,M=(t-e)/i;for(let R=0;R<=s;R++){let C=[],D=R/s,k=D*(t-e)+e;for(let W=0;W<=n;W++){let G=W/n,P=G*l+o,N=Math.sin(P),j=Math.cos(P);x.x=k*N,x.y=-D*i+f,x.z=k*j,d.push(x.x,x.y,x.z),y.set(N,M,j).normalize(),u.push(y.x,y.y,y.z),p.push(G,1-D),C.push(m++)}g.push(C)}for(let R=0;R<n;R++)for(let C=0;C<s;C++){let D=g[C][R],k=g[C+1][R],W=g[C+1][R+1],G=g[C][R+1];(e>0||C!==0)&&(h.push(D,k,G),E+=3),(t>0||C!==s-1)&&(h.push(k,W,G),E+=3)}c.addGroup(v,E,0),v+=E})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ys=class r extends rs{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hn=class r extends ke{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,p,m,g){let f=g+1,v=[];for(let _=0;_<=f;_++){v[_]=[];let y=u.clone().lerp(m,_/f),x=p.clone().lerp(m,_/f),E=f-_;for(let M=0;M<=E;M++)v[_][M]=M===0&&_===f?y:y.clone().lerp(x,M/E)}for(let _=0;_<f;_++)for(let y=0;y<2*(f-_)-1;y++){let x=Math.floor(y/2);y%2==0?(l(v[_][x+1]),l(v[_+1][x]),l(v[_][x])):(l(v[_][x+1]),l(v[_+1][x+1]),l(v[_+1][x]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,g){g<0&&u.x===1&&(a[p]=u.x-1),m.x===0&&m.z===0&&(a[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new S,m=new S,g=new S;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],g),o(p,m,g,u)})(n),(function(u){let p=new S;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(u),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(i),(function(){let u=new S;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let g=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-f)}var p;(function(){let m=new S,g=new S,f=new S,v=new S,_=new ne,y=new ne,x=new ne;for(let E=0,M=0;E<s.length;E+=9,M+=6){m.set(s[E+0],s[E+1],s[E+2]),g.set(s[E+3],s[E+4],s[E+5]),f.set(s[E+6],s[E+7],s[E+8]),_.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),x.set(a[M+4],a[M+5]),v.copy(m).add(g).add(f).divideScalar(3);let R=d(v);h(_,M+0,m,R),h(y,M+2,g,R),h(x,M+4,f,R)}})(),(function(){for(let m=0;m<a.length;m+=6){let g=a[m+0],f=a[m+2],v=a[m+4],_=Math.max(g,f,v),y=Math.min(g,f,v);_>.9&&y<.1&&(g<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),v<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Zs=class r extends hn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Vr=new S,Wr=new S,Uo=new S,jr=new mi,zl=class extends ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Hn*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:f,c:v}=jr;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),jr.getNormal(Uo),d[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,d[2]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=d[_],E=d[y],M=jr[h[_]],R=jr[h[y]],C=`${x}_${E}`,D=`${E}_${x}`;D in u&&u[D]?(Uo.dot(u[D].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(R.x,R.y,R.z)),u[D]=null):C in u||(u[C]={index0:c[_],index1:c[y],normal:Uo.clone()})}}for(let m in u)if(u[m]){let{index0:g,index1:f}=u[m];Vr.fromBufferAttribute(o,g),Wr.fromBufferAttribute(o,f),p.push(Vr.x,Vr.y,Vr.z),p.push(Wr.x,Wr.y,Wr.z)}this.setAttribute("position",new be(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ba=class extends qs{constructor(e){super(e),this.uuid=kt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new qs().fromJSON(n))}return this}},sm=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Iu(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(m,g,f,v){let _=[],y,x,E,M,R;for(y=0,x=g.length;y<x;y++)E=g[y]*v,M=y<x-1?g[y+1]*v:m.length,R=Iu(m,E,M,v,!1),R===R.next&&(R.steiner=!0),_.push(dm(R));for(_.sort(cm),y=0;y<_.length;y++)f=hm(_[y],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<n;m+=t)d=r[m],u=r[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ks(s,a,t,o,l,p,0),a};function Iu(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Pu(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Pu(s,r[s],r[s+1],a);return a&&Ua(a,a.next)&&(Js(a),a=a.next),a}function un(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Ua(i,i.next)&&et(i.prev,i,i.next)!==0)i=i.next;else{if(Js(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ks(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=kl(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,v,_,y,x,E,M,R,C=1;do{for(v=g,g=null,x=null,E=0;v;){for(E++,_=v,M=0,f=0;f<C&&(M++,_=_.nextZ,_);f++);for(R=C;M>0||R>0&&_;)M!==0&&(R===0||!_||v.z<=_.z)?(y=v,v=v.nextZ,M--):(y=_,_=_.nextZ,R--),x?x.nextZ=y:g=y,y.prevZ=x,x=y;v=_}x.nextZ=null,C*=2}while(E>1)})(m)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?am(r,i,n,s):rm(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Js(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Ks(r=om(un(r),e,t),e,t,i,n,s,2):a===2&&lm(r,e,t,i,n,s):Ks(un(r),e,t,i,n,s,1);break}}function rm(r){let e=r.prev,t=r,i=r.next;if(et(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&kn(n,o,s,l,a,c,m.x,m.y)&&et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function am(r,e,t,i){let n=r.prev,s=r,a=r.next;if(et(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,g=o>l?o>c?o:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,v=kl(p,m,e,t,i),_=kl(g,f,e,t,i),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=v&&x&&x.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&kn(o,h,l,d,c,u,y.x,y.y)&&et(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&kn(o,h,l,d,c,u,x.x,x.y)&&et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&kn(o,h,l,d,c,u,y.x,y.y)&&et(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&kn(o,h,l,d,c,u,x.x,x.y)&&et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function om(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Ua(n,s)&&hd(n,i,i.next,s)&&$s(n,s)&&$s(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Js(i),Js(i.next),i=r=s),i=i.next}while(i!==r);return un(i)}function lm(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pm(a,o)){let l=ud(a,o);return a=un(a,a.next),l=un(l,l.next),Ks(a,e,t,i,n,s,0),void Ks(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function cm(r,e){return r.x-e.x}function hm(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,m,g=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&kn(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),$s(o,n)&&(m<g||m===g&&(o.x>a.x||o.x===a.x&&um(a,o)))&&(a=o,g=m)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=ud(t,r);return un(i,i.next),un(t,t.next)}function um(r,e){return et(r.prev,r,e.prev)<0&&et(e.next,r,r.next)<0}function kl(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function dm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function kn(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function pm(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&hd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&($s(r,e)&&$s(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(et(r.prev,r,e.prev)||et(r,e.prev,e))||Ua(r,e)&&et(r.prev,r,r.next)>0&&et(e.prev,e,e.next)>0)}function et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ua(r,e){return r.x===e.x&&r.y===e.y}function hd(r,e,t,i){let n=qr(et(r,e,t)),s=qr(et(r,e,i)),a=qr(et(t,i,r)),o=qr(et(t,i,e));return n!==s&&a!==o||!(n!==0||!Xr(r,t,e))||!(s!==0||!Xr(r,i,e))||!(a!==0||!Xr(t,r,i))||!(o!==0||!Xr(t,e,i))}function Xr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function qr(r){return r>0?1:r<0?-1:0}function $s(r,e){return et(r.prev,r,r.next)<0?et(r,e,r.next)>=0&&et(r,r.prev,e)>=0:et(r,e,r.prev)<0||et(r,r.next,e)<0}function ud(r,e){let t=new Hl(r.i,r.x,r.y),i=new Hl(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Pu(r,e,t,i){let n=new Hl(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Js(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Hl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Fi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Lu(e),Du(i,e);let a=e.length;t.forEach(Lu);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Du(i,t[l]);let o=sm(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Lu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Du(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Gl=class r extends ke{constructor(e=new ba([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:fm,y,x,E,M,R,C=!1;v&&(y=v.getSpacedPoints(h),C=!0,u=!1,x=v.computeFrenetFrames(h,!1),E=new S,M=new S,R=new S),u||(f=0,p=0,m=0,g=0);let D=o.extractPoints(c),k=D.shape,W=D.holes;if(!Fi.isClockWise(k)){k=k.reverse();for(let F=0,I=W.length;F<I;F++){let U=W[F];Fi.isClockWise(U)&&(W[F]=U.reverse())}}let G=Fi.triangulateShape(k,W),P=k;for(let F=0,I=W.length;F<I;F++){let U=W[F];k=k.concat(U)}function N(F,I,U){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(I,U)}let j=k.length,q=G.length;function $(F,I,U){let b,L,z,te=F.x-I.x,O=F.y-I.y,Q=U.x-F.x,Z=U.y-F.y,ie=te*te+O*O,de=te*Z-O*Q;if(Math.abs(de)>Number.EPSILON){let ue=Math.sqrt(ie),_e=Math.sqrt(Q*Q+Z*Z),Te=I.x-O/ue,ze=I.y+te/ue,Le=((U.x-Z/_e-Te)*Z-(U.y+Q/_e-ze)*Q)/(te*Z-O*Q);b=Te+te*Le-F.x,L=ze+O*Le-F.y;let ye=b*b+L*L;if(ye<=2)return new ne(b,L);z=Math.sqrt(ye/2)}else{let ue=!1;te>Number.EPSILON?Q>Number.EPSILON&&(ue=!0):te<-Number.EPSILON?Q<-Number.EPSILON&&(ue=!0):Math.sign(O)===Math.sign(Z)&&(ue=!0),ue?(b=-O,L=te,z=Math.sqrt(ie)):(b=te,L=O,z=Math.sqrt(ie/2))}return new ne(b/z,L/z)}let K=[];for(let F=0,I=P.length,U=I-1,b=F+1;F<I;F++,U++,b++)U===I&&(U=0),b===I&&(b=0),K[F]=$(P[F],P[U],P[b]);let ce=[],fe,J=K.concat();for(let F=0,I=W.length;F<I;F++){let U=W[F];fe=[];for(let b=0,L=U.length,z=L-1,te=b+1;b<L;b++,z++,te++)z===L&&(z=0),te===L&&(te=0),fe[b]=$(U[b],U[z],U[te]);ce.push(fe),J=J.concat(fe)}for(let F=0;F<f;F++){let I=F/f,U=p*Math.cos(I*Math.PI/2),b=m*Math.sin(I*Math.PI/2)+g;for(let L=0,z=P.length;L<z;L++){let te=N(P[L],K[L],b);he(te.x,te.y,-U)}for(let L=0,z=W.length;L<z;L++){let te=W[L];fe=ce[L];for(let O=0,Q=te.length;O<Q;O++){let Z=N(te[O],fe[O],b);he(Z.x,Z.y,-U)}}}let se=m+g;for(let F=0;F<j;F++){let I=u?N(k[F],J[F],se):k[F];C?(M.copy(x.normals[0]).multiplyScalar(I.x),E.copy(x.binormals[0]).multiplyScalar(I.y),R.copy(y[0]).add(M).add(E),he(R.x,R.y,R.z)):he(I.x,I.y,0)}for(let F=1;F<=h;F++)for(let I=0;I<j;I++){let U=u?N(k[I],J[I],se):k[I];C?(M.copy(x.normals[F]).multiplyScalar(U.x),E.copy(x.binormals[F]).multiplyScalar(U.y),R.copy(y[F]).add(M).add(E),he(R.x,R.y,R.z)):he(U.x,U.y,d/h*F)}for(let F=f-1;F>=0;F--){let I=F/f,U=p*Math.cos(I*Math.PI/2),b=m*Math.sin(I*Math.PI/2)+g;for(let L=0,z=P.length;L<z;L++){let te=N(P[L],K[L],b);he(te.x,te.y,d+U)}for(let L=0,z=W.length;L<z;L++){let te=W[L];fe=ce[L];for(let O=0,Q=te.length;O<Q;O++){let Z=N(te[O],fe[O],b);C?he(Z.x,Z.y+y[h-1].y,y[h-1].x+U):he(Z.x,Z.y,d+U)}}}function oe(F,I){let U=F.length;for(;--U>=0;){let b=U,L=U-1;L<0&&(L=F.length-1);for(let z=0,te=h+2*f;z<te;z++){let O=j*z,Q=j*(z+1);A(I+b+O,I+L+O,I+L+Q,I+b+Q)}}}function he(F,I,U){l.push(F),l.push(I),l.push(U)}function le(F,I,U){w(F),w(I),w(U);let b=n.length/3,L=_.generateTopUV(i,n,b-3,b-2,b-1);B(L[0]),B(L[1]),B(L[2])}function A(F,I,U,b){w(F),w(I),w(b),w(I),w(U),w(b);let L=n.length/3,z=_.generateSideWallUV(i,n,L-6,L-3,L-2,L-1);B(z[0]),B(z[1]),B(z[3]),B(z[1]),B(z[2]),B(z[3])}function w(F){n.push(l[3*F+0]),n.push(l[3*F+1]),n.push(l[3*F+2])}function B(F){s.push(F.x),s.push(F.y)}(function(){let F=n.length/3;if(u){let I=0,U=j*I;for(let b=0;b<q;b++){let L=G[b];le(L[2]+U,L[1]+U,L[0]+U)}I=h+2*f,U=j*I;for(let b=0;b<q;b++){let L=G[b];le(L[0]+U,L[1]+U,L[2]+U)}}else{for(let I=0;I<q;I++){let U=G[I];le(U[2],U[1],U[0])}for(let I=0;I<q;I++){let U=G[I];le(U[0]+j*h,U[1]+j*h,U[2]+j*h)}}i.addGroup(F,n.length/3-F,0)})(),(function(){let F=n.length/3,I=0;oe(P,I),I+=P.length;for(let U=0,b=W.length;U<b;U++){let L=W[U];oe(L,I),I+=L.length}i.addGroup(F,n.length/3-F,1)})()}this.setAttribute("position",new be(n,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new xa[n.type]().fromJSON(n)),new r(i,e.options)}},fm={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ne(s,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],m=e[3*n+2],g=e[3*s],f=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-d),new ne(u,1-m),new ne(g,1-v)]:[new ne(o,1-l),new ne(h,1-d),new ne(p,1-m),new ne(f,1-v)]}},Qs=class r extends hn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},er=class r extends hn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},dn=class r extends ke{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new S,m=new ne;for(let g=0;g<=n;g++){for(let f=0;f<=i;f++){let v=s+f/i*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let g=0;g<n;g++){let f=g*(i+1);for(let v=0;v<i;v++){let _=v+f,y=_,x=_+i+1,E=_+i+2,M=_+1;o.push(y,x,M),o.push(x,E,M)}}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vl=class r extends ke{constructor(e=new ba([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;Fi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,v=m.length;f<v;f++){let _=m[f];Fi.isClockWise(_)===!0&&(m[f]=_.reverse())}let g=Fi.triangulateShape(p,m);for(let f=0,v=m.length;f<v;f++){let _=m[f];p=p.concat(_)}for(let f=0,v=p.length;f<v;f++){let _=p[f];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let f=0,v=g.length;f<v;f++){let _=g[f],y=_[0]+d,x=_[1]+d,E=_[2]+d;i.push(y,x,E),l+=3}}this.setIndex(i),this.setAttribute("position",new be(n,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},Gi=class r extends ke{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new S,u=new S,p=[],m=[],g=[],f=[];for(let v=0;v<=i;v++){let _=[],y=v/i,x=0;v===0&&a===0?x=.5/t:v===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let M=E/t;d.x=-e*Math.cos(n+M*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(n+M*s)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),f.push(M+x,1-y),_.push(c++)}h.push(_)}for(let v=0;v<i;v++)for(let _=0;_<t;_++){let y=h[v][_+1],x=h[v][_],E=h[v+1][_],M=h[v+1][_+1];(v!==0||a>0)&&p.push(y,x,M),(v!==i-1||l<Math.PI)&&p.push(x,E,M)}this.setIndex(p),this.setAttribute("position",new be(m,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Wl=class r extends hn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},pn=class r extends ke{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new S,d=new S,u=new S;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let g=m/n*s,f=p/i*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(g),d.y=(e+t*Math.cos(f))*Math.sin(g),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let g=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,v=(n+1)*(p-1)+m,_=(n+1)*p+m;a.push(g,f,_),a.push(f,v,_)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},jl=class r extends ke{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new S,u=new S,p=new S,m=new S,g=new S,f=new S,v=new S;for(let y=0;y<=i;++y){let x=y/i*s*Math.PI*2;_(x,s,a,e,p),_(x+.01,s,a,e,m),f.subVectors(m,p),v.addVectors(m,p),g.crossVectors(f,v),v.crossVectors(g,f),g.normalize(),v.normalize();for(let E=0;E<=n;++E){let M=E/n*Math.PI*2,R=-t*Math.cos(M),C=t*Math.sin(M);d.x=p.x+(R*v.x+C*g.x),d.y=p.y+(R*v.y+C*g.y),d.z=p.z+(R*v.z+C*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/i),h.push(E/n)}}for(let y=1;y<=i;y++)for(let x=1;x<=n;x++){let E=(n+1)*(y-1)+(x-1),M=(n+1)*y+(x-1),R=(n+1)*y+x,C=(n+1)*(y-1)+x;o.push(E,M,C),o.push(M,R,C)}function _(y,x,E,M,R){let C=Math.cos(y),D=Math.sin(y),k=E/x*y,W=Math.cos(k);R.x=M*(2+W)*.5*C,R.y=M*(2+W)*D*.5,R.z=M*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Xl=class r extends ke{constructor(e=new _a(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new S,l=new S,c=new ne,h=new S,d=[],u=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,h);let v=a.normals[f],_=a.binormals[f];for(let y=0;y<=n;y++){let x=y/n*Math.PI*2,E=Math.sin(x),M=-Math.cos(x);l.x=M*v.x+E*_.x,l.y=M*v.y+E*_.y,l.z=M*v.z+E*_.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let v=0;v<=n;v++)c.x=f/t,c.y=v/n,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let v=1;v<=n;v++){let _=(n+1)*(f-1)+(v-1),y=(n+1)*f+(v-1),x=(n+1)*f+v,E=(n+1)*(f-1)+v;m.push(_,y,E),m.push(y,x,E)}})()})(),this.setIndex(m),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new xa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ql=class extends ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new S,s=new S;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),v=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,v),Uu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Uu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Uu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var ag=Object.freeze({__proto__:null,BoxGeometry:ai,CapsuleGeometry:Ol,CircleGeometry:ss,ConeGeometry:Ys,CylinderGeometry:rs,DodecahedronGeometry:Zs,EdgesGeometry:zl,ExtrudeGeometry:Gl,IcosahedronGeometry:Qs,LatheGeometry:Ma,OctahedronGeometry:er,PlaneGeometry:zi,PolyhedronGeometry:hn,RingGeometry:dn,ShapeGeometry:Vl,SphereGeometry:Gi,TetrahedronGeometry:Wl,TorusGeometry:pn,TorusKnotGeometry:jl,TubeGeometry:Xl,WireframeGeometry:ql});var Tt=class extends Ut{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_t=class extends Tt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Yr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function mm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function gm(r){let e=r.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort((function(i,n){return r[i]-r[n]})),t}function Nu(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function dd(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var Vi=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends Vi{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:s=e,o=2*t-i;break;case xh:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=e,l=2*i-t;break;case xh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),g=m*m,f=g*m,v=-u*f+2*u*g-u*m,_=(1+u)*f+(-1.5-2*u)*g+(-.5+u)*m+1,y=(-1-p)*f+(1.5+p)*g+.5*m,x=p*f-p*g;for(let E=0;E!==o;++E)s[E]=v*a[h+E]+_*a[c+E]+y*a[l+E]+x*a[d+E];return s}},Zl=class extends Vi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Kl=class extends Vi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Ht=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yn:t=this.InterpolantFactoryMethodDiscrete;break;case Zn:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yn;case this.InterpolantFactoryMethodLinear:return Zn;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&mm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Qa,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ht.prototype.TimeBufferType=Float32Array,Ht.prototype.ValueBufferType=Float32Array,Ht.prototype.DefaultInterpolation=Zn;var Di=class extends Ht{constructor(e,t,i){super(e,t,i)}};Di.prototype.ValueTypeName="bool",Di.prototype.ValueBufferType=Array,Di.prototype.DefaultInterpolation=Yn,Di.prototype.InterpolantFactoryMethodLinear=void 0,Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Ht{};Sa.prototype.ValueTypeName="color";var yi=class extends Ht{};yi.prototype.ValueTypeName="number";var $l=class extends Vi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(s,0,a,c-o,a,c,l);return s}},xi=class extends Ht{InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion",xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Ht{constructor(e,t,i){super(e,t,i)}};Ui.prototype.ValueTypeName="string",Ui.prototype.ValueBufferType=Array,Ui.prototype.DefaultInterpolation=Yn,Ui.prototype.InterpolantFactoryMethodLinear=void 0,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Ht{};Mi.prototype.ValueTypeName="vector";var Ta=class{constructor(e="",t=-1,i=[],n=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=kt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(vm(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(Ht.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=gm(l);l=Nu(l,1,h),c=Nu(c,1,h),n||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new yi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let d=h[1],u=n[d];u||(n[d]=u=[]),u.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,u,p,m){if(u.length!==0){let g=[],f=[];dd(u,g,f,p),g.length!==0&&m.push(new h(d,g,f))}},n=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(d&&d.length!==0)if(d[0].morphTargets){let u={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let m=0;m<d[p].morphTargets.length;m++)u[d[p].morphTargets[m]]=-1;for(let m in u){let g=[],f=[];for(let v=0;v!==d[p].morphTargets.length;++v){let _=d[p];g.push(_.time),f.push(_.morphTarget===m?1:0)}n.push(new yi(".morphTargetInfluence["+m+"]",g,f))}l=u.length*a}else{let u=".bones["+t[h].name+"]";i(Mi,u+".position",d,"pos",n),i(xi,u+".quaternion",d,"rot",n),i(Mi,u+".scale",d,"scl",n)}}return n.length===0?null:new this(s,l,n,o)}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return Sa;case"quaternion":return xi;case"bool":case"boolean":return Di;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],i=[];dd(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Ni={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Jl=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},_m=new Jl,bi=class{constructor(e){this.manager=e!==void 0?e:_m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},Ql=class extends Error{constructor(e,t){super(e),this.response=t}},tr=class extends bi{constructor(e){super(e)}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ni.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(fi[e]!==void 0)return void fi[e].push({onLoad:t,onProgress:i,onError:n});fi[e]=[],fi[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=fi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,m=p!==0,g=0,f=new ReadableStream({start(v){(function _(){d.read().then((({done:y,value:x})=>{if(y)v.close();else{g+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:p});for(let M=0,R=h.length;M<R;M++){let C=h[M];C.onProgress&&C.onProgress(E)}v.enqueue(x),_()}}),(y=>{v.error(y)}))})()}});return new Response(f)}throw new Ql(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then((p=>u.decode(p)))}}})).then((c=>{Ni.add(e,c);let h=fi[e];delete fi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ec=class extends bi{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ni.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=Os("img");function l(){h(),Ni.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),n&&n(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var wa=class extends bi{constructor(e){super(e)}load(e,t,i,n){let s=new vt,a=new ec(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}},as=class extends Ke{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ea=class extends as{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},No=new xe,Fu=new S,Bu=new S,ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fu),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tc=class extends ir{constructor(){super(new ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*$n*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;i===t.fov&&n===t.aspect&&s===t.far||(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Aa=class extends as{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new tc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ou=new xe,As=new S,Fo=new S,ic=class extends ir{constructor(){super(new ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),i.position.copy(As),Fo.copy(i.position),Fo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Fo),i.updateMatrixWorld(),n.makeTranslation(-As.x,-As.y,-As.z),Ou.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou)}},fn=class extends as{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ic}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nc=class extends ir{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new nc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let i=0,n=e.length;i<n;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ra=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ni.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{n&&n(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return Ni.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){n&&n(c),Ni.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));Ni.add(e,l),s.manager.itemStart(e)}};var og=new xe,lg=new xe,cg=new xe;var hg=new S,ug=new Ct,dg=new S,pg=new S;var fg=new S,mg=new Ct,gg=new S,vg=new S;var vc="\\[\\]\\.:\\/",ym=new RegExp("["+vc+"]","g"),Bo="[^"+vc+"]",xm="[^"+vc.replace("\\.","")+"]",Mm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Bo)+/(WCOD+)?/.source.replace("WCOD",xm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bo)+"$"),bm=["material","materials","bones","map"],Ye=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);bm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=class{constructor(r,e,t){let i=t||Ye.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray],Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _g=new Float32Array(1);var zu=new xe,Ca=class{constructor(e,t,i=0,n=1/0){this.ray=new an(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(e,t=!0,i=[]){return sc(e,this,i,t),i.sort(ku),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)sc(e[n],this,i,t);return i.sort(ku),i}};function ku(r,e){return r.distance-e.distance}function sc(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)sc(s[a],e,t,!0)}}var yg=new ne;var xg=new S,Mg=new S;var bg=new S;var Sg=new S,Tg=new xe,wg=new xe;var Eg=new S,Ag=new ge,Rg=new ge;var Cg=new S,Ig=new S,Pg=new S;var Lg=new S,Dg=new ks;var Ug=new Lt;var Ng=new S;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var fd=[{id:1,name:"\u9752\u83B2\u521D\u6C60",subtitle:"\u5DE6\u624B\u6447\u6746\u7CBE\u51C6\u7784\u51C6\uFF0C\u53F3\u624B\u70B9\u51FB\u53D1\u5C04\uFF0C\u4E09\u9897\u540C\u8272\u8FDE\u6D88",mood:"daylight",colorCount:4,totalMarbles:48,baseSpeed:2.25,turretPos:{x:0,z:.5},bridges:[.31],points:[{x:-11.4,z:-5.6},{x:-6.4,z:-6.2},{x:0,z:-6.4},{x:6.4,z:-6},{x:9.8,z:-3.2},{x:10,z:1.4},{x:8,z:5.4},{x:2.4,z:6.4},{x:-4.2,z:6.2},{x:-8.8,z:3.8},{x:-9.4,z:-.4},{x:-6.6,z:-3.4},{x:-1.2,z:-3.8},{x:4.2,z:-3.2},{x:6.8,z:-.2},{x:6,z:3},{x:1.8,z:3.8},{x:-3.2,z:3.2},{x:-4.8,z:.8}],props:[{type:"pavilion",x:-11.4,z:5.2,scale:.96,rotY:.45},{type:"wood_dock",x:10.2,z:5.8,scale:1,rotY:-.6},{type:"pond_boat",x:-7.2,z:1.6,scale:.85,rotY:.7},{type:"maple_tree",x:11.4,z:-5.8,scale:1.08,rotY:.6},{type:"willow_tree",x:-11.6,z:-1.4,scale:1.02,rotY:.9},{type:"pine_tree",x:11.8,z:-.4,scale:.92,rotY:1.4},{type:"scholar_rock",x:11.4,z:3.2,scale:1.12,rotY:.5},{type:"bamboo_cluster",x:-5.8,z:-8.1,scale:1.1,rotY:.3},{type:"bamboo_cluster",x:6.2,z:-8.1,scale:1.05,rotY:1.8},{type:"garden_bush",x:-9.2,z:-7.8,scale:1,rotY:.2},{type:"garden_bush",x:8.8,z:7.8,scale:1,rotY:1.4},{type:"garden_flower",x:-3.2,z:7.9,scale:1.05,rotY:.4},{type:"garden_flower",x:4.5,z:7.9,scale:1,rotY:1.2},{type:"garden_bench",x:.4,z:-8,scale:1,rotY:0},{type:"stone_lantern",x:-2.8,z:-1.2,scale:.95,rotY:.2},{type:"stone_lantern",x:4,z:1.4,scale:.95,rotY:-.4},{type:"lotus_cluster",x:-2.4,z:1.2,scale:.95,rotY:.8},{type:"lotus_cluster",x:3.4,z:-1,scale:.9,rotY:2.1}]},{id:2,name:"\u66F2\u6C34\u6D41\u89DE",subtitle:"\u7ECF\u5178\u53CC\u5F2F\u957F\u6C34\u9053\uFF0C\u4F18\u5148\u6253\u53D1\u5149\u706B\u73E0\u3001\u51B0\u73E0\u4E0E\u5012\u6D41\u73E0",mood:"golden",colorCount:4,totalMarbles:58,baseSpeed:2.42,turretPos:{x:0,z:0},bridges:[.22,.58],points:[{x:-11.4,z:5.8},{x:-8.6,z:6},{x:-8.2,z:2.2},{x:-8.6,z:-2.6},{x:-6.2,z:-6},{x:0,z:-6.2},{x:6.2,z:-6},{x:9.4,z:-3},{x:9.6,z:1.8},{x:7.4,z:5.8},{x:2,z:6.2},{x:-3.6,z:5.8},{x:-5.2,z:2.6},{x:-5.4,z:-1.4},{x:-3.2,z:-3.6},{x:2,z:-3.6},{x:5.6,z:-1.8},{x:5.8,z:1.8},{x:2.8,z:3.6},{x:-1.8,z:3.2}],props:[{type:"pavilion",x:11.4,z:-5.2,scale:.98,rotY:-.6},{type:"wood_dock",x:-10.8,z:-5.2,scale:1,rotY:.8},{type:"pond_boat",x:7.4,z:-.4,scale:.85,rotY:1.5},{type:"maple_tree",x:-11.4,z:-3.8,scale:1.15,rotY:.2},{type:"maple_tree",x:11.4,z:5.2,scale:1,rotY:2.1},{type:"willow_tree",x:-11.4,z:1.8,scale:1.05,rotY:.9},{type:"scholar_rock",x:0,z:-8,scale:1.2,rotY:.4},{type:"bamboo_cluster",x:-5.2,z:-8,scale:1.05,rotY:1.2},{type:"garden_bush",x:5.6,z:-8,scale:1,rotY:.6},{type:"garden_flower",x:-6.4,z:7.9,scale:1,rotY:.3},{type:"garden_bench",x:2.8,z:8,scale:1,rotY:3.14},{type:"stone_lantern",x:-3.2,z:.4,scale:.95,rotY:0},{type:"stone_lantern",x:3.2,z:-.4,scale:.95,rotY:.5},{type:"lotus_cluster",x:-2.2,z:-1.4,scale:.9,rotY:1.4},{type:"lotus_cluster",x:2.8,z:1.4,scale:.9,rotY:.3}]},{id:3,name:"\u53CC\u6865\u6620\u6708",subtitle:"\u4E94\u8272\u7389\u73E0\u767B\u573A\uFF0C\u5584\u7528\u53CC\u6865\u95F4\u9699\u4E0E\u540C\u8272\u78C1\u5438\u56DE\u626F",mood:"mist",colorCount:5,totalMarbles:68,baseSpeed:2.55,turretPos:{x:0,z:.2},bridges:[.19,.49],points:[{x:-11.4,z:-5.2},{x:-6.8,z:-6.2},{x:0,z:-6.4},{x:6.8,z:-6},{x:10,z:-2.8},{x:10,z:2.2},{x:7.2,z:5.8},{x:1.2,z:6.4},{x:-5.2,z:6},{x:-9.4,z:3.2},{x:-9.4,z:-1.2},{x:-6.2,z:-3.6},{x:-.4,z:-3.8},{x:5.4,z:-3.2},{x:7,z:.2},{x:5.2,z:3.4},{x:0,z:3.8},{x:-5.2,z:2.8},{x:-5.4,z:-.4}],props:[{type:"pavilion",x:-11.4,z:5.4,scale:.96,rotY:.5},{type:"pine_tree",x:11.6,z:-5.4,scale:1.1,rotY:.4},{type:"maple_tree",x:11.6,z:4.8,scale:1.05,rotY:1.7},{type:"willow_tree",x:-11.4,z:-1.8,scale:1,rotY:.8},{type:"pond_boat",x:8.2,z:-4.2,scale:.82,rotY:-.4},{type:"scholar_rock",x:-11.2,z:1.4,scale:1.1,rotY:.8},{type:"bamboo_cluster",x:0,z:-8.2,scale:1.1,rotY:.1},{type:"garden_bush",x:-5.8,z:-8,scale:1,rotY:.4},{type:"garden_flower",x:5.2,z:8,scale:1.05,rotY:.8},{type:"garden_bench",x:-2.4,z:8,scale:1,rotY:3.14},{type:"stone_lantern",x:-3,z:-1,scale:.92,rotY:.2},{type:"stone_lantern",x:3.4,z:.6,scale:.92,rotY:.9},{type:"lotus_cluster",x:3,z:-1.4,scale:.92,rotY:2.4},{type:"lotus_cluster",x:-2.6,z:1.6,scale:.88,rotY:.6}]},{id:4,name:"\u67AB\u6797\u56DE\u5ECA",subtitle:"\u7EA2\u67AB\u5EAD\u9662\u9006\u5411\u957F\u5ECA\uFF0C\u5C04\u4E2D\u60AC\u8D4F\u53E4\u94DC\u94B1\u7ACB\u5F97\u9AD8\u5206",mood:"autumn",colorCount:5,totalMarbles:76,baseSpeed:2.7,turretPos:{x:-.4,z:.2},bridges:[.36],points:[{x:11.4,z:-5.6},{x:6.4,z:-6.2},{x:0,z:-6.4},{x:-6.6,z:-6},{x:-10,z:-2.6},{x:-9.8,z:2.4},{x:-6.6,z:6},{x:.4,z:6.4},{x:6.8,z:5.8},{x:9.8,z:2.2},{x:9.2,z:-2.2},{x:5.2,z:-3.8},{x:-1,z:-3.8},{x:-6,z:-2.4},{x:-6.2,z:1.6},{x:-2.8,z:3.8},{x:3,z:3.6},{x:5.8,z:1.2},{x:4.6,z:-1.4}],props:[{type:"pavilion",x:11.4,z:5.2,scale:.98,rotY:-.5},{type:"maple_tree",x:-11.6,z:-5.4,scale:1.2,rotY:.3},{type:"maple_tree",x:-11.4,z:5.2,scale:1.08,rotY:1.4},{type:"maple_tree",x:11.4,z:-1.6,scale:.96,rotY:2.2},{type:"wood_dock",x:-11.4,z:.2,scale:1,rotY:1.57},{type:"scholar_rock",x:4,z:-8,scale:1.15,rotY:.5},{type:"garden_bush",x:-4.2,z:-8,scale:1.05,rotY:1.1},{type:"garden_flower",x:0,z:8,scale:1.05,rotY:.2},{type:"stone_lantern",x:-3.4,z:.6,scale:.92,rotY:.3},{type:"stone_lantern",x:2.4,z:-.8,scale:.92,rotY:1.1},{type:"lotus_cluster",x:2.2,z:1.2,scale:.9,rotY:.4},{type:"lotus_cluster",x:-3,z:-1.4,scale:.95,rotY:1.9}]},{id:5,name:"\u7389\u9F99\u76D8\u6E0A",subtitle:"\u7ECF\u5178\u9AD8\u80FD\u53CC\u5708\u76D8\u9F99\u9053\uFF0C\u8282\u594F\u7D27\u51D1\u3001\u8FDE\u6D88\u723D\u5FEB\uFF01",mood:"golden",colorCount:5,totalMarbles:86,baseSpeed:2.85,turretPos:{x:0,z:0},bridges:[.16,.52],points:[{x:-11.4,z:0},{x:-10.2,z:-4.6},{x:-5.4,z:-6.4},{x:.6,z:-6.4},{x:6.6,z:-5.8},{x:10.2,z:-2.4},{x:10.2,z:2.4},{x:6.6,z:6},{x:0,z:6.4},{x:-6.4,z:5.8},{x:-8.8,z:2.2},{x:-7.4,z:-2.4},{x:-3,z:-3.8},{x:3,z:-3.8},{x:6.8,z:-1.4},{x:6.8,z:1.8},{x:3.2,z:3.8},{x:-2.6,z:3.6},{x:-4.8,z:1.2},{x:-4.2,z:-1.2}],props:[{type:"pavilion",x:-11.4,z:5.4,scale:.96,rotY:.5},{type:"pine_tree",x:11.6,z:-5.4,scale:1.15,rotY:.6},{type:"maple_tree",x:-11.2,z:-5.6,scale:1.08,rotY:1.2},{type:"willow_tree",x:11.8,z:4.8,scale:1.05,rotY:2},{type:"pond_boat",x:-8.8,z:-3.2,scale:.8,rotY:.5},{type:"bamboo_cluster",x:4.2,z:-8.2,scale:1.08,rotY:.7},{type:"garden_bush",x:-3.8,z:-8.2,scale:1,rotY:.3},{type:"garden_bench",x:3.6,z:8.1,scale:1,rotY:3.14},{type:"stone_lantern",x:-2.2,z:-1.2,scale:.9,rotY:.1},{type:"stone_lantern",x:3.4,z:.8,scale:.9,rotY:.8},{type:"lotus_cluster",x:3.2,z:-1.2,scale:.88,rotY:1.3},{type:"lotus_cluster",x:-2.4,z:1.6,scale:.9,rotY:2.5}]},{id:6,name:"\u6C5F\u5357\u591C\u5BB4",subtitle:"\u6708\u8272\u6696\u706F\u591C\u5EAD\u9662\uFF0C\u516D\u8272\u7EC8\u6781\u5927\u5E08\u957F\u8F68\uFF01",mood:"night",colorCount:6,totalMarbles:96,baseSpeed:3,turretPos:{x:0,z:0},bridges:[.27,.59],points:[{x:-11.4,z:-5.6},{x:-6.2,z:-6.2},{x:0,z:-6.4},{x:6.4,z:-6},{x:10.2,z:-2.6},{x:10,z:2.6},{x:6.4,z:6},{x:0,z:6.4},{x:-6.4,z:6},{x:-9.8,z:2.6},{x:-9.4,z:-2},{x:-5.4,z:-3.8},{x:.8,z:-3.8},{x:6,z:-2.6},{x:7,z:1},{x:4.2,z:3.6},{x:-1.8,z:3.8},{x:-5.6,z:1.8},{x:-4.8,z:-1}],props:[{type:"pavilion",x:11.4,z:-5.2,scale:1,rotY:-.6},{type:"pavilion",x:-11.4,z:5.4,scale:.92,rotY:.5},{type:"maple_tree",x:-11.6,z:-1.2,scale:1.08,rotY:.8},{type:"willow_tree",x:11.8,z:4.4,scale:1.05,rotY:1.5},{type:"pond_boat",x:8,z:4.4,scale:.85,rotY:-.8},{type:"bamboo_cluster",x:-6.2,z:-8.2,scale:1.08,rotY:.4},{type:"garden_bush",x:5.2,z:-8.2,scale:1,rotY:.9},{type:"stone_lantern",x:-6.8,z:-.2,scale:1.02,rotY:.2},{type:"stone_lantern",x:6.8,z:-.6,scale:1.02,rotY:.8},{type:"stone_lantern",x:0,z:-7.8,scale:1.05,rotY:.4},{type:"stone_lantern",x:0,z:7.8,scale:1,rotY:.1},{type:"lotus_cluster",x:-2.4,z:-1.4,scale:.9,rotY:.5},{type:"lotus_cluster",x:3,z:1.4,scale:.9,rotY:2.2}]}],ls=["\u521D\u5165\u6C5F\u5357","\u7AF9\u5F71\u542C\u98CE","\u66F2\u6C34\u6D41\u89DE","\u67AB\u6797\u665A\u7167","\u96EA\u843D\u5BD2\u5EAD","\u6708\u4E0B\u6C5F\u5357","\u70DF\u96E8\u753B\u822B","\u7FE0\u5FAE\u8336\u5C71","\u7EEF\u6A31\u82B1\u5F84","\u9526\u7EE3\u706F\u4F1A"],Sm=[fd.map(r=>r.name),["\u5BFB\u7AF9","\u77F3\u4E0A\u6E05\u6CC9","\u96E8\u6253\u82AD\u8549","\u9E6D\u8FC7\u6C40\u6D32","\u8FDC\u5CAB","\u6625\u5C71\u5165\u753B"],["\u83B2\u53F6\u7530\u7530","\u8377\u98CE","\u542C\u96E8\u5ECA","\u6D6E\u9999","\u78A7\u6CE2\u6E21","\u4E00\u6C60\u6E05\u590F"],["\u6842\u5F71","\u665A\u67AB","\u843D\u971E\u6E21","\u91D1\u98CE","\u971C\u6797\u6DF1\u5904","\u96C1\u5F52\u5357\u6D66"],["\u521D\u96EA","\u6697\u9999","\u5BD2\u6C5F\u72EC\u9493","\u8E0F\u96EA","\u677E\u4E0B\u95EE\u6885","\u5C0F\u5EAD\u98DE\u767D"],["\u6708\u51FA\u4E1C\u5C71","\u661F\u6CB3","\u706F\u5F71","\u591C\u6CCA","\u7409\u7483\u6708","\u4EBA\u95F4\u56DB\u65F6"],["\u70DF\u6CE2\u753B\u822B","\u9752\u7BF7\u542C\u6A79","\u674F\u82B1\u6625\u96E8","\u767D\u9E6D\u6C99\u6D32","\u6D6E\u5149\u63A0\u5F71","\u70DF\u96E8\u5F52\u821F"],["\u660E\u524D\u65B0\u8317","\u7AF9\u7089\u70F9\u8336","\u4E91\u96FE\u68AF\u7530","\u677E\u6D9B\u6E05\u97F5","\u5C71\u6CC9\u716E\u96EA","\u8336\u9999\u6EE1\u9662"],["\u82B1\u671D\u521D\u9701","\u7EEF\u6A31\u6F2B\u5824","\u843D\u82F1\u7F24\u7EB7","\u66F2\u5F84\u901A\u5E7D","\u82B1\u5F71\u6276\u758F","\u6625\u6DF1\u4F3C\u6D77"],["\u5343\u706F\u521D\u4E0A","\u706B\u6811\u94F6\u82B1","\u661F\u6865\u94C1\u9501","\u6E38\u9F99\u620F\u73E0","\u7389\u58F6\u5149\u8F6C","\u9526\u7EE3\u76DB\u4E16"]],_c={mirror:{id:"mirror",tag:"\u798F \xB7 \u7CD6\u846B\u82A6\u8FDE\u9501",shortTag:"\u7CD6\u846B\u82A6\u723D\u5173",desc:"\u5BF9\u79F0\u5939\u5FC3\u7389\u73E0\u9635\uFF0C\u6253\u7206\u4E2D\u95F4\u81EA\u52A8\u78C1\u5438 4\u20138 \u8FDE\u6D88\uFF0C\u4E00\u53D1\u6E05\u534A\u6761\uFF01",marbles:118,colorCount:4,speed:2.24},tricolor:{id:"tricolor",tag:"\u798F \xB7 \u4E09\u8272\u72C2\u6F6E",shortTag:"\u4E09\u8272\u72C2\u6F6E",desc:"\u4EC5\u4E09\u8272\u9AD8\u8FA8\u8BC6\u7389\u73E0 + \u9AD8\u9891\u7409\u7483\u767E\u642D\u73E0\uFF0C\u6307\u54EA\u6D88\u54EA\u8F7B\u677E\u5341\u8FDE\u7206\uFF01",marbles:132,colorCount:3,speed:2.34},fireworks:{id:"fireworks",tag:"\u798F \xB7 \u70DF\u706B\u6B89\u7206",shortTag:"\u70DF\u706B\u6B89\u7206",desc:"\u6EE1\u8F68\u706B\u73E0\u3001\u96F7\u7EB9\u4E0E\u91D1\u83B2\uFF0C\u652F\u6301\u70B8\u5F39\u94FE\u5F0F\u6B89\u7206\uFF0C\u70AE\u70AE\u8FDE\u73AF\u5927\u70DF\u82B1\uFF01",marbles:128,colorCount:4,speed:2.3},coinrain:{id:"coinrain",tag:"\u798F \xB7 \u6EE1\u5EAD\u94DC\u94B1\u96E8",shortTag:"\u94DC\u94B1\u8D4F\u91D1",desc:"\u5168\u7A0B\u91D1\u8272\u7A7F\u4E91\u6FC0\u5149 + \u9AD8\u9891\u5927\u94DC\u94B1\u96E8\uFF0C\u51FB\u4E2D\u94DC\u94B1\u89E6\u53D1\u5012\u6D41\u4E0E\u53CC\u500D\u7206\u5206\uFF01",marbles:122,colorCount:4,speed:2.28}},Fa={3:"mirror",6:"fireworks",9:"tricolor",15:"coinrain",18:"fireworks",21:"mirror",27:"tricolor",30:"fireworks",33:"coinrain",39:"mirror",42:"fireworks",45:"tricolor",51:"coinrain",54:"mirror",57:"fireworks",60:"tricolor"},md=Object.keys(Fa).map(Number),pd=[[[-11,-6],[-4,-6],[5,-6],[10,-5],[10,1],[9,5],[2,6],[-7,6],[-10,4],[-10,-1],[-7,-3],[0,-3],[6,-3],[7,1],[5,3],[0,3],[-5,2],[-6,0]],[[11,6],[9,2],[10,-4],[7,-6],[1,-6],[-5,-6],[-10,-5],[-10,1],[-9,5],[-3,6],[3,6],[6,4],[6,-1],[4,-3],[-2,-3],[-6,-2],[-6,2],[-3,3]],[[-11,6],[-10,2],[-10,-4],[-7,-6],[-2,-5],[4,-6],[9,-5],[10,0],[10,5],[6,6],[0,6],[-5,5],[-7,1],[-5,-2],[0,-2.5],[5,-2],[7,1],[4,3]],[[-11,-5],[-8,-2],[-10,2],[-8,6],[-1,6],[5,6],[10,4],[9,-1],[10,-5],[5,-6],[-1,-6],[-5,-5],[-5,0],[-4,3],[1,3],[5,2],[6,-2],[3,-3]],[[0,-7],[-4,-6],[-9,-5],[-10,0],[-9,5],[-4,6],[2,6],[9,5],[10,0],[9,-5],[5,-6],[3,-4],[6,-1],[5,2],[0,3],[-5,2],[-6,-2],[-3,-3]],[[11,-5],[5,-6],[-1,-6],[-8,-6],[-10,-2],[-10,4],[-6,6],[1,6],[8,6],[10,3],[9,-1],[6,-3],[1,-3],[-5,-3],[-7,0],[-5,3],[1,3],[5,2]],[[-11,-4],[-8,-6],[-3,-5],[2,-6],[8,-5],[10,-1],[8,4],[3,6],[-2,4],[-7,6],[-10,2],[-8,-2],[-4,-3],[2,-3],[6,-1],[5,2],[0,3],[-4,1]],[[11,-5],[6,-6],[0,-5],[-6,-6],[-10,-3],[-9,2],[-5,6],[1,6],[7,5],[10,1],[7,-2],[2,-3],[-3,-2],[-6,1],[-3,3],[2,3],[5,1],[3,-1]],[[-11,5],[-10,0],[-9,-5],[-4,-6],[2,-6],[8,-5],[10,-1],[9,4],[4,6],[-2,6],[-6,4],[-6,-1],[-3,-3],[3,-3],[6,0],[4,3],[-1,3],[-3,1]],[[0,7],[6,6],[10,2],[10,-3],[6,-6],[0,-6],[-6,-6],[-10,-3],[-10,2],[-7,5],[-2,4],[3,4],[7,1],[6,-2],[2,-3],[-3,-3],[-6,0],[-3,2]]],Tm=["\u5EAD\u9662","\u6625","\u590F","\u79CB","\u51AC","\u591C","\u6625","\u590F","\u79CB","\u591C"],wm=["daylight","mist","daylight","autumn","mist","night","mist","daylight","golden","night"];function cs(r){let e=Number.isSafeInteger(r)&&r>0?r:1,t=(e-1)%6,i=Math.floor((e-1)/6)%ls.length,n=Math.floor((e-1)/(ls.length*6)),s=fd[t],a=Fa[(e-1)%60+1]||null,o=a?_c[a]:null,l;if(!i)l={...s,id:e,season:"\u5EAD\u9662",baseSpeed:Math.min(3.85,s.baseSpeed+n*.25)};else{let c=[1,1,-1,1,-1,1,1,-1,1,-1][i],h=[1,1,1,-1,-1,1,-1,1,-1,1][i],d=i>=6?(i-6+t)%pd.length:t,u=pd[d].map(([m,g],f)=>({x:c*m+.28*Math.sin(f*.94+i)*Math.sin(f*.27),z:h*g+.2*Math.sin(f*.73+i)})),p=s.props.filter(m=>Math.abs(m.x)>10.4||Math.abs(m.z)>7.3).map(m=>({...m,x:c*m.x,z:h*m.z}));for(let m of[-1,1])p.push({type:"lotus_cluster",x:m*2.35,z:m*.8,scale:.65},{type:"stone_lantern",x:m*3.6,z:0,scale:.7});l={...s,id:e,points:u,props:p,season:Tm[i],name:Sm[i][t],mood:wm[i],turretPos:{x:0,z:0},bridges:[.14+.025*t,...i>=2?[.48+.012*t]:[]],totalMarbles:60+Math.min(36,i*4)+t*4,colorCount:Math.min(6,4+Math.floor((i+t)/4)),baseSpeed:Math.min(3.85,2.38+Math.min(.85,i*.1)+t*.08+n*.2)}}return o&&(l={...l,isBonus:!0,bonusType:o.id,bonusTag:o.tag,bonusShortTag:o.shortTag,subtitle:o.desc,mood:o.id==="fireworks"?"night":o.id==="coinrain"?"golden":l.mood,colorCount:o.colorCount,totalMarbles:o.marbles+Math.min(28,i*3),baseSpeed:Math.min(2.75,o.speed+Math.min(.28,i*.03))}),l}var ar={daylight:{sky:"#CBE0E6",fog:"#D6E6E8",waterDeep:"#1A525A",waterShallow:"#317F80",sunColor:"#FFF5E1",sunIntensity:2.05,hemiSky:"#F0F9FF",hemiGround:"#789870",hemiIntensity:.95,lanternIntensity:1.3},golden:{sky:"#EBD7BE",fog:"#EFE0CA",waterDeep:"#205159",waterShallow:"#42837D",sunColor:"#FFDFAD",sunIntensity:2.25,hemiSky:"#FFF4E0",hemiGround:"#998262",hemiIntensity:.88,lanternIntensity:1.9},mist:{sky:"#D4E4E2",fog:"#DCE9E6",waterDeep:"#1C4E56",waterShallow:"#3B8082",sunColor:"#F7FAFF",sunIntensity:1.85,hemiSky:"#EEF8FA",hemiGround:"#7B9483",hemiIntensity:1.02,lanternIntensity:1.4},autumn:{sky:"#ECD5C5",fog:"#EFE0D3",waterDeep:"#254852",waterShallow:"#457479",sunColor:"#FFD6A5",sunIntensity:2.15,hemiSky:"#FFF0E0",hemiGround:"#9B7558",hemiIntensity:.9,lanternIntensity:2.1},night:{sky:"#142032",fog:"#1A2B40",waterDeep:"#0B1D2E",waterShallow:"#163D54",sunColor:"#A0C8F5",sunIntensity:1.18,hemiSky:"#5878A8",hemiGround:"#243548",hemiIntensity:.68,lanternIntensity:6}};var Ba=class{constructor(e,t=[]){this.controlPoints=e,this.samples=[],this.totalLength=0,this.bridgeZones=[],this._build(e,t)}_catmull(e,t,i,n,s){let a=s*s,o=a*s,l=.5*(2*t.x+(-e.x+i.x)*s+(2*e.x-5*t.x+4*i.x-n.x)*a+(-e.x+3*t.x-3*i.x+n.x)*o),c=.5*(2*t.z+(-e.z+i.z)*s+(2*e.z-5*t.z+4*i.z-n.z)*a+(-e.z+3*t.z-3*i.z+n.z)*o);return{x:l,z:c}}_build(e,t){let i=[],n=e.length,s=32;for(let h=0;h<n-1;h++){let d=e[Math.max(0,h-1)],u=e[h],p=e[h+1],m=e[Math.min(n-1,h+2)];for(let g=0;g<s;g++)i.push(this._catmull(d,u,p,m,g/s))}i.push({...e[n-1]});let a=[0];for(let h=1;h<i.length;h++){let d=Math.hypot(i[h].x-i[h-1].x,i[h].z-i[h-1].z);a.push(a[h-1]+d)}this.totalLength=a[a.length-1];let l=Math.max(20,Math.ceil(this.totalLength/.1)),c=0;for(let h=0;h<=l;h++){let d=h/l*this.totalLength;for(;c<a.length-2&&a[c+1]<d;)c++;let u=Math.max(1e-6,a[c+1]-a[c]),p=Math.min(1,Math.max(0,(d-a[c])/u)),m=i[c].x+(i[c+1].x-i[c].x)*p,g=i[c].z+(i[c+1].z-i[c].z)*p;this.samples.push({s:d,x:m,z:g,tx:1,tz:0})}for(let h=0;h<this.samples.length;h++){let d=this.samples[Math.max(0,h-1)],u=this.samples[Math.min(this.samples.length-1,h+1)],p=u.x-d.x,m=u.z-d.z,g=Math.hypot(p,m)||1;this.samples[h].tx=p/g,this.samples[h].tz=m/g}this.bridgeZones=t.map(h=>{let d=h*this.totalLength,u=this.sampleAt(d),p=Math.atan2(-u.tz,u.tx)+Math.PI/2;return{sStart:d-.85,sEnd:d+.85,sMid:d,x:u.x,z:u.z,angle:p}})}sampleAt(e){if(e<=0)return{...this.samples[0]};if(e>=this.totalLength)return{...this.samples[this.samples.length-1]};let t=e/this.totalLength*(this.samples.length-1),i=Math.floor(t),n=Math.min(this.samples.length-1,i+1),s=t-i,a=this.samples[i],o=this.samples[n],l=a.tx+(o.tx-a.tx)*s,c=a.tz+(o.tz-a.tz)*s,h=Math.hypot(l,c)||1;return{s:e,x:a.x+(o.x-a.x)*s,z:a.z+(o.z-a.z)*s,tx:l/h,tz:c/h}}isUnderBridge(e){for(let t of this.bridgeZones)if(e>=t.sStart&&e<=t.sEnd)return!0;return!1}};var it=.54,rt=it*2,or=42,gd=["bomb","slow","reverse","laser"],hs=[["wild","\u7409\u7483",3,"\u53D1\u5C04\u540E\u968F\u547D\u4E2D\u7684\u73E0\u5B50\u53D8\u8272"],["thunder","\u96F7\u7EB9",7,"\u6D88\u53BB\u9644\u8FD1\u540C\u8272\u73E0"],["lotus","\u91D1\u83B2",13,"\u6E05\u7A7A\u4E00\u5708\u7389\u73E0"],["pierce","\u7A7F\u4E91",19,"\u7A7F\u8FC7\u7B2C\u4E00\u6392\uFF0C\u51FB\u4E2D\u540E\u6392"],["twin","\u9634\u9633",25,"\u6362\u7403\u53EF\u5207\u6362\u4E24\u8272\uFF0C\u4FDD\u7559\u4E0B\u9897\u73E0"]],ft={zen:{label:"\u7985\u610F",speedMul:.82,scoreMul:1,desc:"\u73E0\u901F\u8212\u7F13\uFF0C\u60A0\u95F2\u89E3\u538B"},classic:{label:"\u7ECF\u5178",speedMul:1,scoreMul:1,desc:"\u539F\u5473\u7956\u739B\u8282\u594F"},master:{label:"\u5B97\u5E08",speedMul:1.22,scoreMul:1.5,desc:"\u73E0\u901F\u52A0\u5FEB \xB7 \u5206\u6570 1.5 \u500D"}};function yc(r){let e=2166136261;for(let i=0;i<r.length;i++)e^=r.charCodeAt(i),e=Math.imul(e,16777619);let t=e>>>0;return()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}var gn=class{constructor(e,t=Math.random,i={}){this.cfg=e,this.rng=t,this.difficulty=ft[i.difficulty]?i.difficulty:"classic",this.dailyDate=i.dailyDate||null,this.endless=!!i.endless,this.endlessPhase=0,this.track=new Ba(e.points,e.bridges||[]),this.turretPos={...e.turretPos},this.nextId=1,this.marbles=[],this.shots=[],this.events=[],this.spawnQueue=this._buildSpawnQueue(e.totalMarbles,e.colorCount),this.totalToSpawn=this.spawnQueue.length,this.clearedCount=0,this.score=0,this.maxCombo=0,this.technique=null,this.twinColor=null,this.streak=0,this.record={precision:0,gaps:0,saves:0,coins:0},this.activeCombo=0,this.elapsedPlay=0,this.introBoostTimer=1.95,this.slowTimer=0,this.reverseTimer=0,this.laserTimer=e.bonusType==="coinrain"?999:0,this.hitStopTimer=0,this.knockbackTimer=0,this.feverTimer=0,this.feverMeter=0,this.pendingBlasts=[],this.coin=null,this.coinCooldown=e.bonusType==="coinrain"?2.4:7.5,this.currentColor=this._pickTurretColor(),this.nextColor=this._pickTurretColor(),this.status="playing",this.dangerRatio=0}snapshot(){let{cfg:e,track:t,rng:i,events:n,...s}=this;return{version:1,level:e.id,state:JSON.parse(JSON.stringify(s))}}restore(e){let t=e==null?void 0:e.state;if((e==null?void 0:e.version)!==1||e.level!==this.cfg.id||(t==null?void 0:t.status)!=="playing"||!Array.isArray(t.marbles)||!Array.isArray(t.shots)||!Array.isArray(t.spawnQueue))return!1;for(let i of Object.keys(this))!["cfg","track","rng","events"].includes(i)&&Object.hasOwnProperty.call(t,i)&&(this[i]=t[i]);return!0}_buildSpawnQueue(e,t){var o,l,c;let i=[];if(((o=this.cfg)==null?void 0:o.bonusType)==="mirror"){let h=-1;for(;i.length<e;){let d=this.rng()<.45?4:3,u=[],p=h;for(let g=0;g<d;g++){let f,v=0;do f=Math.floor(this.rng()*t),v++;while(f===p&&t>1&&v<12);u.push(f),p=f}h=u[0];let m=[];for(let g=0;g<u.length;g++)m.push(u[g],u[g]);for(let g=u.length-2;g>=0;g--)m.push(u[g],u[g]);for(let g of m)i.length<e&&i.push(g)}return i}let n=((l=this.cfg)==null?void 0:l.bonusType)==="tricolor"?.66:(c=this.cfg)!=null&&c.isBonus?.58:.52,s=Math.floor(this.rng()*t),a=0;for(let h=0;h<e;h++){if(a===0||a<2&&this.rng()<n||a===2&&this.rng()<.16)a++;else{let d,u=0;do d=Math.floor(this.rng()*t),u++;while(d===s&&t>1&&u<12);d===s&&t>1&&(d=(s+1)%t),s=d,a=1}i.push(s)}return i}_pickTurretColor(){if(this.marbles.length>0&&this.spawnQueue.length===0){let e=[...new Set(this.marbles.map(t=>t.color))];return e[Math.floor(this.rng()*e.length)]}if(this.marbles.length>=4&&this.rng()<.8){let e=[...new Set(this.marbles.map(t=>t.color))];return e[Math.floor(this.rng()*e.length)]}return Math.floor(this.rng()*this.cfg.colorCount)}_ensureValidTurretColors(){if(this.marbles.length===0||this.spawnQueue.length>0)return;let e=new Set(this.marbles.map(t=>t.color));e.has(this.currentColor)||(this.currentColor=this._pickTurretColor()),e.has(this.nextColor)||(this.nextColor=this._pickTurretColor())}swapColors(){if(this.status!=="playing")return!1;if(this.technique==="twin"&&this.twinColor!=null)return[this.currentColor,this.twinColor]=[this.twinColor,this.currentColor],this.events.push({type:"SWAP"}),!0;let e=this.currentColor;return this.currentColor=this.nextColor,this.nextColor=e,this.events.push({type:"SWAP",currentColor:this.currentColor,nextColor:this.nextColor}),!0}fire(e,t,i={}){var u,p;if(this.status!=="playing")return!1;let n=this.feverTimer>0||(u=this.cfg)!=null&&u.isBonus?3:2;if(this.shots.length>=n)return!1;let s=Math.hypot(e,t);if(s<1e-4)return!1;let a=e/s,o=t/s,l=.96,c=this.turretPos.x+a*l,h=this.turretPos.z+o*l,d=this.currentColor;return this.shots.push({id:this.nextId++,color:d,x:c,z:h,technique:this.technique,passId:this.technique==="pierce"?this.frontId(a,o):null,origin:{x:c,z:h},gap:!1,bounces:0,bankable:!i.discard,vx:a*or,vz:o*or}),this.technique=null,this.twinColor=null,this.currentColor=this.nextColor,this.nextColor=this._pickTurretColor(),!this.technique&&(((p=this.cfg)==null?void 0:p.bonusType)==="tricolor"?this.rng()<.24:this.feverTimer>0&&this.rng()<.22)&&(this.technique="wild"),this.activeCombo=0,this.events.push({type:"FIRE",color:d,x:c,z:h,dirX:a,dirZ:o}),!0}frontId(e,t){let i=this.turretPos.x+e*.96,n=this.turretPos.z+t*.96,s=this.firstContact(i,n,e,t,26,!0);if(s.hitIdx<0)return null;let a=this.marbles[s.hitIdx].id;return this.firstContact(i,n,e,t,26,!0,a).hitIdx>=0?a:null}crossesGap(e,t){if(!e.origin||e.passId!=null)return!1;let i=e.vx/or,n=e.vz/or;for(let s=1;s<this.marbles.length;s++){let a=this.marbles[s-1].s,o=this.marbles[s].s;if(o-a<2*rt||o-a>7*rt||this.track.isUnderBridge((a+o)/2))continue;let l=this.track.sampleAt(a),c=this.track.sampleAt(o),h=c.x-l.x,d=c.z-l.z,u=i*d-n*h;if(Math.abs(u)<.001)continue;let p=l.x-e.origin.x,m=l.z-e.origin.z,g=(p*d-m*h)/u,f=(p*n-m*i)/u;if(g>0&&g<t&&f>0&&f<1&&Math.min(f,1-f)*Math.hypot(h,d)>it*1.88)return!0}return!1}firstContact(e,t,i,n,s,a=!1,o=null){let l=s,c=-1,h=it*1.88,d=h*h;for(let u=0;u<this.marbles.length;u++){let p=this.marbles[u];if(o!=null&&p.id===o)continue;let m=a?this.predictedS(p):p.s;if(this.track.isUnderBridge(m))continue;let g=this.track.sampleAt(m),f=g.x-e,v=g.z-t,_=f*i+v*n;if(_<0||_>l+h)continue;let y=f*f+v*v-_*_;if(y<=d){let x=Math.max(0,_-Math.sqrt(d-y));(x<l||c<0&&x===l)&&(l=x,c=u)}}return{hitIdx:c,bestT:l}}predictedS(e){let t=this.track.sampleAt(e.s),i=Math.max(0,Math.hypot(t.x-this.turretPos.x,t.z-this.turretPos.z)-.96-it*1.88)/or;return Math.max(.05,Math.min(this.track.totalLength,e.s+(e.velocity||0)*i))}computeAimPreview(e,t){let i=Math.hypot(e,t);if(i<1e-4)return null;let n=e/i,s=t/i,a=this.turretPos.x+n*.96,o=this.turretPos.z+s*.96,l=this.laserTimer>0?26:15.5,{hitIdx:c,bestT:h}=this.firstContact(a,o,n,s,l,!0,this.technique==="pierce"?this.frontId(n,s):null),d=a+n*h,u=o+s*h,p=null,m=!1,g=[];if(c>=0){let f=this.marbles[c],v=this.track.sampleAt(this.predictedS(f)),_=(d-v.x)*v.tx+(u-v.z)*v.tz,y=Math.max(.25,Math.min(this.track.totalLength-.5,this.predictedS(f)+(_>=0?it:-it)));if(p=this.track.sampleAt(y),!f.frozen){let x=this.technique==="wild"?f.color:this.currentColor,E=_>=0?c+1:c,M=[];for(let R=E-1;R>=0;R--){let C=this.marbles[R],D=R===E-1?y:this.predictedS(this.marbles[R+1]);if(C.color===x&&!C.frozen&&D-this.predictedS(C)<=rt+.35)M.push(this.track.sampleAt(this.predictedS(C)));else break}for(let R=E;R<this.marbles.length;R++){let C=this.marbles[R],D=R===E?y:this.predictedS(this.marbles[R-1]);if(C.color===x&&!C.frozen&&this.predictedS(C)-D<=rt+.35)M.push(this.track.sampleAt(this.predictedS(C)));else break}M.length>=2&&(m=!0,g=M)}}return{origin:{x:a,z:o},end:{x:d,z:u},hitIdx:c,insertPos:p,willMatch:m,matchPositions:g,color:this.currentColor}}_spawnNextMarble(){var o,l,c;if(this.endless&&this.spawnQueue.length<18){let h=Math.min(6,4+Math.floor(this.elapsedPlay/75)),d=this._buildSpawnQueue(28,h);this.spawnQueue.push(...d),this.totalToSpawn+=d.length}if(this.spawnQueue.length===0||this.marbles.length>0&&this.marbles[0].s<rt*.98)return;let e=this.spawnQueue.shift(),t=null,i=this.totalToSpawn-this.spawnQueue.length;if(((o=this.cfg)==null?void 0:o.bonusType)==="fireworks"){if(i>=3&&(i%4===0||this.rng()<.22)){let h=["bomb","bomb","lotus","thunder","reverse"];t=h[Math.floor(this.rng()*h.length)]}}else if((l=this.cfg)!=null&&l.isBonus){if(i>=4&&this.rng()<.165){let h=["bomb","thunder","lotus","wild","slow","reverse"];t=h[Math.floor(this.rng()*h.length)]}}else i>=7&&this.rng()<.105&&(t=gd[Math.floor(this.rng()*gd.length)]);let n=hs.filter(h=>this.cfg.id>=h[2]);!t&&n.length&&i%17===9&&(t=n[(n.length-1+Math.floor(i/17))%n.length][0]);let a=!((c=this.cfg)!=null&&c.isBonus)&&(this.cfg.season==="\u51AC"||this.endless&&this.endlessPhase===3)&&!t&&i>=10&&this.rng()<.11;this.marbles.unshift({id:this.nextId++,color:e,s:0,powerUp:t,frozen:a,pulling:!1,roll:0,popScale:1,bump:0})}_spawnBonusCoin(){for(let e=0;e<14;e++){let t=this.rng()*Math.PI*2,i=3.5+this.rng()*4.2,n=this.turretPos.x+Math.cos(t)*i,s=this.turretPos.z+Math.sin(t)*i*.7;if(Math.abs(n)<8.4&&Math.abs(s)<4.8){this.coin={x:n,z:s,life:0,maxLife:9.5},this.events.push({type:"COIN_SPAWN",x:n,z:s});return}}}step(e){var a,o;if(this.status!=="playing")return;if(this.elapsedPlay+=e,this.hitStopTimer>0){this.hitStopTimer=Math.max(0,this.hitStopTimer-e);return}if(this.introBoostTimer>0&&(this.introBoostTimer=Math.max(0,this.introBoostTimer-e)),this.slowTimer>0&&(this.slowTimer=Math.max(0,this.slowTimer-e)),this.reverseTimer>0&&(this.reverseTimer=Math.max(0,this.reverseTimer-e)),this.laserTimer>0&&((a=this.cfg)==null?void 0:a.bonusType)!=="coinrain"&&(this.laserTimer=Math.max(0,this.laserTimer-e)),this.knockbackTimer>0&&(this.knockbackTimer=Math.max(0,this.knockbackTimer-e)),this.feverTimer>0?(this.feverTimer=Math.max(0,this.feverTimer-e),this.feverTimer===0&&this.events.push({type:"FEVER_END"})):this.feverMeter>0&&(this.feverMeter=Math.max(0,this.feverMeter-4.5*e)),this.pendingBlasts.length>0){for(let l=this.pendingBlasts.length-1;l>=0;l--)if(this.pendingBlasts[l].delay-=e,this.pendingBlasts[l].delay<=0){let c=this.pendingBlasts.splice(l,1)[0];this._triggerPowerUp(c.kind,c.x,c.z,c.color,c.depth)}}this._spawnNextMarble();for(let l of this.marbles)l.beforeMove=l.s;let t=0;this.marbles.length>0&&(t=this.marbles[this.marbles.length-1].s/Math.max(1,this.track.totalLength));let i=ft[this.difficulty]||ft.classic,n=this.endless?1+Math.min(.45,this.elapsedPlay/240):1;if(this.endless){let l=Math.floor(this.elapsedPlay/60)%5;l!==this.endlessPhase&&(this.endlessPhase=l,this.events.push({type:"SEASON_SHIFT",phase:l}))}let s=this.cfg.baseSpeed*i.speedMul*n;if(this.introBoostTimer>0?s*=3.8:this.reverseTimer>0?s=-7.2:this.knockbackTimer>0?s=-3.4:this.slowTimer>0?s*=.28:t<.42?s*=1.24:t>.78&&(s*=.84),this.marbles.length>0){if(this.reverseTimer>0||this.knockbackTimer>0){for(let l=0;l<this.marbles.length;l++){let c=this.marbles[l].s;this.marbles[l].s=Math.max(.05+l*.001,c+s*e),this.marbles[l].roll+=(this.marbles[l].s-c)/it}for(let l=1;l<this.marbles.length;l++)this.marbles[l].s-this.marbles[l-1].s<rt&&(this.marbles[l].s=this.marbles[l-1].s+rt)}else{if(this.spawnQueue.length>0||!this.marbles.some(c=>c.pulling)){let c=this.marbles[0].s,h=this.spawnQueue.length>0?1:.78;this.marbles[0].s+=s*h*e,this.marbles[0].roll+=(this.marbles[0].s-c)/it}for(let c=1;c<this.marbles.length;c++){let h=this.marbles[c-1],d=this.marbles[c],u=h.s+rt;if(d.s<u){let p=u-d.s;d.s=u,d.roll+=p/it}}}this._updateMagneticPullBack(e);for(let l of this.marbles)l.velocity=Math.max(-10,Math.min(10,(l.s-l.beforeMove)/e))||0}if(this.coin?(this.coin.life+=e,this.coin.life>=this.coin.maxLife&&(this.coin=null,this.events.push({type:"COIN_EXPIRE"}))):this.introBoostTimer<=0&&(this.coinCooldown-=e,this.coinCooldown<=0&&(this.coinCooldown=((o=this.cfg)==null?void 0:o.bonusType)==="coinrain"?3+this.rng()*1.8:13+this.rng()*7,this._spawnBonusCoin())),this._updateShots(e),this.marbles.length===0&&this.spawnQueue.length===0){this.status="won",this.pendingBlasts=[];let l=this.score>=this.totalToSpawn*55||this.maxCombo>=3?3:this.maxCombo>=2?2:1;this.events.push({type:"WIN",score:this.score,maxCombo:this.maxCombo,stars:l});return}if(this.marbles.length>0){let l=this.marbles[this.marbles.length-1].s,c=l/Math.max(1,this.track.totalLength);this.dangerRatio=Math.max(0,Math.min(1,(c-.68)/.32)),l>=this.track.totalLength-.4&&(this.status="lost",this.events.push({type:"LOSE"}))}else this.dangerRatio=0}_updateMagneticPullBack(e){for(let t=0;t<this.marbles.length-1;t++){let i=this.marbles[t],n=this.marbles[t+1],s=n.s-i.s;if(s>rt+.03)if(n.pulling&&i.color===n.color){let a=Math.min(s-rt,16.5*e),o=t+1;for(;o<this.marbles.length-1&&this.marbles[o+1].s-this.marbles[o].s<=rt+.04;)o++;for(let l=t+1;l<=o;l++)this.marbles[l].s-=a,this.marbles[l].roll-=a/it;if(this.marbles[t+1].s-i.s<=rt+.015){this.marbles[t+1].s=i.s+rt,n.pulling=!1;let l=this.track.sampleAt((i.s+n.s)*.5);this.events.push({type:"PULL_SLAM",x:l.x,z:l.z,color:i.color}),this._checkMatchAt(t,!0,n.pullCombo);break}}else i.color!==n.color&&(n.pulling=!1);else n.pulling&&(n.pulling=!1)}}_updateShots(e){var t;for(let i=this.shots.length-1;i>=0;i--){let n=this.shots[i],s=n.x,a=n.z;if(n.x+=n.vx*e,n.z+=n.vz*e,n.bankable&&n.bounces===0&&(Math.abs(n.x)>12.1||Math.abs(n.z)>7.35)&&(Math.abs(n.x)>12.1&&(n.vx=-n.vx,n.x=Math.sign(n.x)*12.05),Math.abs(n.z)>7.35&&(n.vz=-n.vz,n.z=Math.sign(n.z)*7.3),n.bounces=1,this.events.push({type:"BANK_BOUNCE",x:n.x,z:n.z})),Math.abs(n.x)>13.4||Math.abs(n.z)>8.6){this.events.push({type:"SPLASH",x:Math.max(-11.8,Math.min(11.8,n.x)),z:Math.max(-7.1,Math.min(7.1,n.z))}),this.shots.splice(i,1),this.streak=0;continue}let o=Math.hypot(n.vx,n.vz),l=n.vx/o,c=n.vz/o,{hitIdx:h,bestT:d}=this.firstContact(s,a,l,c,o*e,!1,n.passId);if(this.coin){let{x:u,z:p}=this.coin,m=Math.max(0,Math.min(d,(u-s)*l+(p-a)*c));if(Math.hypot(s+m*l-u,a+m*c-p)<it+.68){this.coin=null,this.record.coins++;let g=((t=this.cfg)==null?void 0:t.bonusType)==="coinrain",f=g?700:350;if(this.score+=f,this.events.push({type:"COIN_HIT",x:u,z:p,points:f,coinRain:g}),g){this.reverseTimer=Math.max(this.reverseTimer,1.5);let v=[];for(let _=0;_<3&&this.marbles.length>0;_++){let y=Math.floor(this.rng()*this.marbles.length),x=this.marbles.splice(y,1)[0],E=this.track.sampleAt(x.s);v.push({id:x.id,color:x.color,...E})}v.length>0&&(this.clearedCount+=v.length,this.events.push({type:"WAVE",kind:"lotus",removed:v,x:u,z:p}),this._triggerGapPulls(),this._ensureValidTurretColors())}}}n.origin&&!n.gap&&(n.gap=this.crossesGap(n,Math.hypot(s-n.origin.x,a-n.origin.z)+d)),h>=0&&(n.x=s+d*l,n.z=a+d*c,this.shots.splice(i,1),this._insertShotIntoChain(n,h))}}_insertShotIntoChain(e,t){let i=this.marbles[t];if(i.frozen){i.frozen=!1,i.popScale=1.32;let f=this.track.sampleAt(i.s),v=ft[this.difficulty]||ft.classic,_=Math.round(80*v.scoreMul);this.score+=_,this.events.push({type:"ICE_BREAK",x:f.x,z:f.z,points:_});return}let n=this.track.sampleAt(i.s),s=(e.x-n.x)*n.tx+(e.z-n.z)*n.tz,a=s>=0?t+1:t,o=s>=0?i.s+rt*.5:Math.max(.05,i.s-rt*.5),l={id:e.id,color:e.technique==="wild"?i.color:e.color,s:o,powerUp:null,pulling:!1,roll:0,popScale:1.28,bump:0};this.marbles.splice(a,0,l);for(let f=Math.max(0,a-3);f<=Math.min(this.marbles.length-1,a+3);f++){if(f===a)continue;let _=1-(Math.abs(f-a)-1)*.3;this.marbles[f].bump=(f>a?1:-1)*.22*_,this.marbles[f].popScale=Math.max(this.marbles[f].popScale||1,1+.14*_)}for(let f=a+1;f<this.marbles.length;f++){let v=this.marbles[f-1].s+rt;if(this.marbles[f].s<v)this.marbles[f].s=v;else break}for(let f=a-1;f>=0;f--){let v=this.marbles[f+1].s-rt;if(this.marbles[f].s>v)this.marbles[f].s=Math.max(.05,v);else break}for(let f=1;f<this.marbles.length;f++)this.marbles[f].s<this.marbles[f-1].s+rt&&(this.marbles[f].s=this.marbles[f-1].s+rt);let c=this.track.sampleAt(l.s);this.events.push({type:"INSERT",id:l.id,x:c.x,z:c.z,color:l.color});let h=this._checkMatchAt(a,!1);this.streak=h?this.streak+1:0,this.record.precision=Math.max(this.record.precision,this.streak),e.gap&&this.record.gaps++;let d=h&&this.dangerRatio>.7;d&&this.record.saves++;let u=ft[this.difficulty]||ft.classic,p=e.bounces>0?150:0,m=Math.round(((e.gap?200:0)+p+Math.min(5,Math.max(0,this.streak-1))*50)*u.scoreMul);this.score+=m;let g=[e.bounces>0?"\u501F\u58C1\u53CD\u5F39":"",e.gap?"\u7A7F\u9699":"",d?"\u9669\u4E2D\u89E3\u56F4":"",this.streak>=2?"\u8FDE\u4E2D "+this.streak:""].filter(Boolean).join(" \xB7 ");g&&this.events.push({type:"PRECISION",label:g,points:m,x:c.x,z:c.z})}_checkMatchAt(e,t,i=this.activeCombo){var m;if(e<0||e>=this.marbles.length)return;let n=this.marbles[e].color,s=e;for(;s>0&&!this.marbles[s-1].frozen&&this.marbles[s-1].color===n&&this.marbles[s].s-this.marbles[s-1].s<=rt+.16;)s--;let a=e;for(;a<this.marbles.length-1&&!this.marbles[a+1].frozen&&this.marbles[a+1].color===n&&this.marbles[a+1].s-this.marbles[a].s<=rt+.16;)a++;let o=a-s+1;if(o<3)return;this.activeCombo=t?i+1:1,this.maxCombo=Math.max(this.maxCombo,this.activeCombo);let c=this.marbles.splice(s,o).map(g=>({id:g.id,color:g.color,powerUp:g.powerUp,...this.track.sampleAt(g.s)})),h=ft[this.difficulty]||ft.classic,d=this.feverTimer>0?1.25:1;this.clearedCount+=o;let u=Math.round(o*50*this.activeCombo*h.scoreMul*d);this.score+=u,this.feverTimer<=0?(this.feverMeter=Math.min(100,this.feverMeter+((m=this.cfg)!=null&&m.isBonus?34:24)+(this.activeCombo-1)*26),(this.feverMeter>=100||this.activeCombo>=3)&&(this.feverTimer=8,this.feverMeter=0,this.events.push({type:"FEVER_START",duration:8}))):this.feverTimer=Math.min(9.5,this.feverTimer+.65),(o>=4||this.activeCombo>=2)&&(this.hitStopTimer=.036,this.knockbackTimer=Math.max(this.knockbackTimer,.18));let p=c[Math.floor(c.length/2)];this.events.push({type:"CLEAR",marbles:c,x:p.x,z:p.z,color:n,count:o,combo:this.activeCombo,points:u});for(let g of c)g.powerUp&&this._triggerPowerUp(g.powerUp,g.x,g.z,n);if(s>0&&s<this.marbles.length){let g=this.marbles[s-1],f=this.marbles[s];g.color===f.color&&(f.pulling=!0,f.pullCombo=this.activeCombo,this.events.push({type:"PULL_START",color:g.color}))}return this._ensureValidTurretColors(),!0}_triggerGapPulls(){for(let e=0;e<this.marbles.length-1;e++){let t=this.marbles[e],i=this.marbles[e+1];i.s-t.s>rt+.04&&t.color===i.color&&!i.pulling&&(i.pulling=!0,i.pullCombo=Math.max(1,this.activeCombo),this.events.push({type:"PULL_START",color:t.color}))}}_triggerPowerUp(e,t,i,n,s=0){var o,l;let a=hs.find(c=>c[0]===e);if(a){if(e==="thunder"||e==="lotus"){let c=[],h=[];this.marbles=this.marbles.filter(u=>{let p=this.track.sampleAt(u.s);return e==="thunder"&&u.color!==n||Math.hypot(p.x-t,p.z-i)>(e==="lotus"?4.2:7.2)?!0:(c.push({...p,color:u.color,powerUp:u.powerUp}),u.powerUp&&s<5&&h.push({kind:u.powerUp,x:p.x,z:p.z,color:u.color}),!1)}),this.clearedCount+=c.length;let d=ft[this.difficulty]||ft.classic;this.score+=Math.round(c.length*65*d.scoreMul*(this.feverTimer>0?1.25:1)),c.length>0&&(this.hitStopTimer=.04,this.knockbackTimer=Math.max(this.knockbackTimer,.22)),this.events.push({type:"WAVE",kind:e,removed:c,x:t,z:i}),h.forEach((u,p)=>{this.pendingBlasts.push({...u,delay:.11*(p+1),depth:s+1}),this.events.push({type:"CHAIN_DETONATE",fromX:t,fromZ:i,toX:u.x,toZ:u.z,kind:u.kind})}),this._triggerGapPulls(),this._ensureValidTurretColors()}else if(this.technique=e,e==="twin"){let c=this.marbles.map(h=>h.color).filter(h=>h!==this.currentColor);this.twinColor=(l=(o=c.find(h=>h!==this.nextColor))!=null?o:c[0])!=null?l:this.nextColor}this.events.push({type:"POWERUP",kind:e,x:t,z:i,label:a[1]});return}if(e==="slow")this.slowTimer=6.5,this.events.push({type:"POWERUP",kind:"slow",x:t,z:i,label:"\u5BD2\u51B0\u7F13\u901F"});else if(e==="reverse")this.reverseTimer=2.8,this.events.push({type:"POWERUP",kind:"reverse",x:t,z:i,label:"\u65F6\u5149\u5012\u6D41"});else if(e==="laser")this.laserTimer=Math.max(this.laserTimer,11),this.events.push({type:"POWERUP",kind:"laser",x:t,z:i,label:"\u7CBE\u51C6\u957F\u8DDD\u6FC0\u5149"});else if(e==="bomb"){let h=[],d=[];for(let m=this.marbles.length-1;m>=0;m--){let g=this.track.sampleAt(this.marbles[m].s);if(Math.hypot(g.x-t,g.z-i)<=3.4){let f=this.marbles.splice(m,1)[0];h.push({id:f.id,color:f.color,...g}),f.powerUp&&s<5&&d.push({kind:f.powerUp,x:g.x,z:g.z,color:f.color})}}this.clearedCount+=h.length;let u=ft[this.difficulty]||ft.classic,p=Math.round((h.length*85+260)*u.scoreMul*(this.feverTimer>0?1.25:1)*(1+s*.25));this.score+=p,this.hitStopTimer=.045,this.knockbackTimer=Math.max(this.knockbackTimer,.24),this.events.push({type:"BOMB_BLAST",x:t,z:i,marbles:h,points:p,depth:s,label:s>0?`\u8FDE\u73AF\u6B89\u7206 \xD7${s+1}`:"\u7206\u88C2\u706B\u73E0"}),d.forEach((m,g)=>{this.pendingBlasts.push({...m,delay:.11*(g+1),depth:s+1}),this.events.push({type:"CHAIN_DETONATE",fromX:t,fromZ:i,toX:m.x,toZ:m.z,kind:m.kind})}),this._triggerGapPulls(),this._ensureValidTurretColors()}}drainEvents(){if(this.events.length===0)return[];let e=this.events;return this.events=[],e}getProgressRatio(){let e=this.spawnQueue.length+this.marbles.length;return Math.max(0,Math.min(1,1-e/Math.max(1,this.totalToSpawn)))}getLiveStars(){let e=this.totalToSpawn*55,t=this.totalToSpawn*32,i=this.totalToSpawn*14;return this.score>=e||this.maxCombo>=3?3:this.score>=t||this.maxCombo>=2?2:this.score>=i||this.clearedCount>=6?1:0}};var lr=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],Oa=class{constructor(){this.ctx=null,this.enabled=!0,this.noiseBuf=null,this.ambient=null,this.ambientChimeTimer=null}unlock(){if(this.enabled){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}_buildNoiseBuffer(){if(!this.ctx)return;let e=Math.floor(this.ctx.sampleRate*.45),t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.noiseBuf=t}vibrate(e){if(this.enabled)try{navigator&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}_osc({freq:e,endFreq:t=null,type:i="sine",gain:n=.16,attack:s=.003,decay:a=.14,delay:o=0}){if(!this.enabled||(this.unlock(),!this.ctx))return;let l=this.ctx.currentTime+o,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(e,l),t!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(25,t),l+a),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+s),h.gain.exponentialRampToValueAtTime(1e-4,l+s+a),c.connect(h),h.connect(this.ctx.destination),c.start(l),c.stop(l+s+a+.02)}_noiseBurst({filterFreq:e=1800,q:t=3,gain:i=.18,decay:n=.06,delay:s=0,filterType:a="bandpass"}){if(!this.enabled||!this.ctx||!this.noiseBuf)return;let o=this.ctx.currentTime+s,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;let c=this.ctx.createBiquadFilter();c.type=a,c.frequency.setValueAtTime(e,o),c.Q.setValueAtTime(t,o);let h=this.ctx.createGain();h.gain.setValueAtTime(i,o),h.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(h),h.connect(this.ctx.destination),l.start(o),l.stop(o+n+.02)}playButtonClick(){this.unlock(),this._osc({freq:740,endFreq:980,type:"sine",gain:.1,decay:.05}),this._osc({freq:1480,type:"triangle",gain:.04,decay:.035}),this.vibrate(6)}playTransition(){this.unlock(),[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._osc({freq:e,type:"sine",gain:.09,decay:.24,delay:t*.045})}),this._noiseBurst({filterFreq:2200,q:1.2,gain:.06,decay:.16})}playShoot(){this.unlock(),this._osc({freq:560,endFreq:180,type:"triangle",gain:.2,decay:.075}),this._osc({freq:1040,endFreq:420,type:"sine",gain:.09,decay:.045}),this._noiseBurst({filterFreq:2500,q:2.2,gain:.13,decay:.042}),this.vibrate(10)}playSwap(){this.unlock(),this._osc({freq:640,endFreq:880,type:"sine",gain:.11,decay:.055}),this._osc({freq:960,endFreq:1220,type:"triangle",gain:.07,decay:.045,delay:.028}),this.vibrate(7)}playInsertClack(){this.unlock(),this._noiseBurst({filterFreq:3600,q:6.5,gain:.26,decay:.035}),this._osc({freq:1520,endFreq:940,type:"sine",gain:.12,decay:.032}),this._osc({freq:245,endFreq:110,type:"triangle",gain:.15,decay:.055}),this.vibrate(12)}playClear(e=1,t=3){this.unlock();let i=Math.min(lr.length-4,Math.max(0,e-1));this._osc({freq:165+e*16,endFreq:52,type:"sine",gain:.28,decay:.17}),(t>=4?[0,1,2,4]:[0,2,3]).forEach((s,a)=>{let o=lr[(i+s)%lr.length];this._osc({freq:o,type:"sine",gain:.17,decay:.25,delay:a*.042}),this._osc({freq:o*2,type:"triangle",gain:.06,decay:.12,delay:a*.042})}),this._noiseBurst({filterFreq:4200,q:3,gain:.15,decay:.07}),this.vibrate(e>=2?[16,22,24]:16)}playPullStart(){this.unlock(),this._osc({freq:280,endFreq:720,type:"sine",gain:.11,decay:.22})}playPullSlam(){this.unlock(),this._osc({freq:215,endFreq:65,type:"triangle",gain:.3,decay:.14}),this._noiseBurst({filterFreq:2800,q:5,gain:.3,decay:.055}),this.vibrate(24)}playBomb(e=0){this.unlock();let t=1+Math.min(5,e)*.12;if(this._osc({freq:145*t,endFreq:30,type:"sawtooth",gain:.3,decay:.38}),this._osc({freq:95*t,endFreq:26,type:"sine",gain:.36,decay:.44}),this._noiseBurst({filterFreq:520+e*220,q:.9,gain:.34,decay:.32,filterType:"lowpass"}),e>0){let i=lr[Math.min(lr.length-1,e+2)];this._osc({freq:i,type:"sine",gain:.16,decay:.28,delay:.02})}this.vibrate([26,28,36])}playFeverStart(){this.unlock(),this._osc({freq:196,endFreq:192,type:"sine",gain:.22,decay:.72}),[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((e,t)=>{this._osc({freq:e,type:"sine",gain:.15,decay:.34,delay:t*.042}),this._osc({freq:e*2,type:"triangle",gain:.045,decay:.16,delay:t*.042})}),this.vibrate([16,24,16,24,30])}playPowerUp(e){if(this.unlock(),e==="bomb")return this.playBomb();if(e==="thunder"){this._osc({freq:220,endFreq:54,type:"sawtooth",gain:.22,decay:.28}),this._noiseBurst({filterFreq:2600,q:1.8,gain:.26,decay:.14}),[1174.66,1567.98,2093].forEach((t,i)=>{this._osc({freq:t,type:"triangle",gain:.13,decay:.2,delay:.02+i*.035})}),this.vibrate([22,24,30]);return}if(e==="lotus"){this._osc({freq:146.83,endFreq:138,type:"sine",gain:.24,decay:.55}),[523.25,659.25,783.99,1046.5,1318.51].forEach((t,i)=>{this._osc({freq:t,type:"sine",gain:.15,decay:.38,delay:i*.04})}),this.vibrate([18,28,22]);return}e==="slow"?[1318.5,1568,1760,2093].forEach((t,i)=>{this._osc({freq:t,type:"sine",gain:.13,decay:.35,delay:i*.05})}):e==="reverse"?[1046.5,880,783.99,659.25,1046.5].forEach((t,i)=>{this._osc({freq:t,type:"triangle",gain:.14,decay:.24,delay:i*.055})}):[659.25,987.77,1318.51].forEach((t,i)=>{this._osc({freq:t,type:"sine",gain:.14,decay:.22,delay:i*.045})}),this.vibrate([14,24,18])}playCoin(){this.unlock(),this._osc({freq:1174.66,type:"sine",gain:.17,decay:.16}),this._osc({freq:1760,type:"sine",gain:.19,decay:.34,delay:.065}),this.vibrate([12,20,16])}playFireworkPop(e=0){this.unlock(),this._osc({freq:190,endFreq:48,type:"sine",gain:.18,decay:.18,delay:e}),this._noiseBurst({filterFreq:3200,q:1.5,gain:.14,decay:.14,delay:e+.02})}playStarPop(e=0){this.unlock();let t=[783.99,1046.5,1318.51],i=t[e%t.length];this._osc({freq:i,type:"sine",gain:.19,decay:.38}),this._osc({freq:i*2,type:"triangle",gain:.08,decay:.18}),this.vibrate(14)}playWin(){this.unlock(),this._osc({freq:130.81,endFreq:128,type:"triangle",gain:.22,decay:.85});let e=[523.25,659.25,783.99,1046.5,987.77,1046.5,1318.51,1567.98],t=[0,.08,.16,.25,.36,.44,.56,.68];e.forEach((i,n)=>{this._osc({freq:i,type:"sine",gain:.17,decay:.48,delay:t[n]}),this._osc({freq:i*2,type:"triangle",gain:.055,decay:.22,delay:t[n]})}),this.playFireworkPop(.28),this.playFireworkPop(.62),this.vibrate([20,35,20,35,45])}playDangerPulse(){this.enabled&&(this.unlock(),this._osc({freq:118,endFreq:68,type:"sine",gain:.14,decay:.14}),this._osc({freq:236,endFreq:140,type:"triangle",gain:.05,decay:.09,delay:.08}))}playSplash(){this.enabled&&(this.unlock(),this._noiseBurst({filterFreq:1100,q:1.6,gain:.12,decay:.11}),this._osc({freq:340,endFreq:170,type:"sine",gain:.08,decay:.09}))}playIceBreak(){this.enabled&&(this.unlock(),this._noiseBurst({filterFreq:5200,q:4.5,gain:.2,decay:.08}),this._osc({freq:2093,endFreq:1318.5,type:"sine",gain:.15,decay:.16}),this._osc({freq:2637,type:"triangle",gain:.09,decay:.11,delay:.03}),this.vibrate(14))}playBankBounce(){this.enabled&&(this.unlock(),this._osc({freq:880,endFreq:620,type:"triangle",gain:.14,decay:.06}),this._noiseBurst({filterFreq:2800,q:5,gain:.14,decay:.03}),this.vibrate(8))}startAmbient(){if(this.enabled&&(this.unlock(),!(!this.ctx||!this.noiseBuf||this.ambient)))try{let e=this.ctx.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=540,t.Q.value=.9;let i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,this.ctx.currentTime),i.gain.exponentialRampToValueAtTime(.014,this.ctx.currentTime+1.4),e.connect(t),t.connect(i),i.connect(this.ctx.destination),e.start(),this.ambient={src:e,gain:i};let n=[[261.63,329.63,392,523.25],[392,440,523.25,392],[329.63,293.66,261.63,392],[523.25,587.33,440,392]],s=0,a=()=>{if(!this.ambient||!this.enabled)return;n[s++%n.length].forEach((l,c)=>{this._osc({freq:l,type:"sine",gain:.024,attack:.025,decay:1.6,delay:c*.58}),this._osc({freq:l*2,type:"triangle",gain:.007,attack:.03,decay:.9,delay:c*.58})}),this.ambientChimeTimer=setTimeout(a,4400+Math.random()*2400)};this.ambientChimeTimer=setTimeout(a,1200)}catch{}}stopAmbient(){if(this.ambientChimeTimer&&(clearTimeout(this.ambientChimeTimer),this.ambientChimeTimer=null),this.ambient){try{this.ambient.src.stop(),this.ambient.src.disconnect()}catch{}this.ambient=null}}playLose(){this.unlock(),[392,349.23,293.66,220].forEach((e,t)=>{this._osc({freq:e,type:"triangle",gain:.17,decay:.3,delay:t*.12})}),this.vibrate([40,40,60])}};var Em={stone:`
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
  `};function vd(r,e,t={value:0}){let i=r.name,n=/Celadon|JadeDark/.test(i)?"jade":/Granite|BlueStone|Taihu/.test(i)?"stone":/Roof/.test(i)?"tile":/Rosewood|Lacquer|Bark/.test(i)?"wood":/Pine|BambooLeaf|Maple/.test(i)?"leaves":null;!n||r.userData.finished||(r.userData.finished=!0,n==="jade"&&(r.roughness=.26,r.clearcoat=.58),n==="leaves"&&(r.side=2),r.customProgramCacheKey=()=>n+"_s2",r.onBeforeCompile=s=>{s.uniforms.windTime=e,s.uniforms.seasonId=t,s.vertexShader=`varying vec3 craftPoint; uniform float windTime;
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
        ${Em[n]}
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
    `)})}var za=class{constructor(){this.eye=new ot,this.target=new ei(1024,640),this.target.texture.minFilter=St,this.target.texture.magFilter=St,this.uniforms={pondImage:{value:this.target.texture},pondProjection:{value:new xe},pondTime:{value:0},pondStrength:{value:0}},this.dirty=!0,this.lastAspect=0}invalidate(){this.dirty=!0}bind(e){this.dirty=!0,this.uniforms.pondStrength.value=0,e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uniforms),t.vertexShader=`uniform mat4 pondProjection; varying vec4 pondCoord;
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
      `)}}update(e){let{camera:t,scene:i,renderer:n,waterMesh:s,elapsed:a}=e;if(this.uniforms.pondTime.value=a,e.camTransition<.96||!this.dirty&&Math.abs(t.aspect-this.lastAspect)<.005)return;this.dirty=!1,this.lastAspect=t.aspect;let o=this.eye,l=s.position.y,c=1024;this.target.setSize(c,Math.min(1024,Math.round(c/t.aspect))),o.copy(t),o.position.y=2*l-t.position.y;let h=t.getWorldDirection(new S);h.y*=-1,o.up.set(0,-1,0),o.lookAt(h.add(o.position)),o.updateMatrixWorld(),this.uniforms.pondProjection.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let d=[s,e.aimGroup,e.fxGroup,e.marbleGroup,e.atmoPoints,...e.fishSwimmers.map(v=>v.mesh)].filter(v=>v.visible),u=n.getRenderTarget(),p=n.clippingPlanes,m=n.shadowMap,g=m.autoUpdate,f=m.needsUpdate;try{d.forEach(v=>v.visible=!1),m.autoUpdate=m.needsUpdate=!1,n.clippingPlanes=[new Bt(new S(0,1,0),-l)],n.setRenderTarget(this.target),n.render(i,o),this.uniforms.pondStrength.value=1}finally{n.setRenderTarget(u),n.clippingPlanes=p,m.autoUpdate=g,m.needsUpdate=f,d.forEach(v=>v.visible=!0)}}};function yd(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new ke,c=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let p=r[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=_d(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][u]);let m=_d(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function _d(r){let e,t,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new st(a,t,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let g=h.getComponent(u,m);o.setComponent(u+d,m,g)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}function xc(r,e){if(e===ed)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===sr||e===Pa){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===sr)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var ka=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ac(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new Ic(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Lc(t)}),this.register(function(t){return new Dc(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new Nc(t)}),this.register(function(t){return new Tc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new Hc(t)})}load(e,t,i,n){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Wi.extractUrlBase(e);a=Wi.resolveURL(c,this.path)}else a=Wi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new tr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Td){try{a[Ue.KHR_BINARY_GLTF]=new Gc(e)}catch(d){n&&n(d);return}s=JSON.parse(a[Ue.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Zc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Ue.KHR_MATERIALS_UNLIT:a[d]=new wc;break;case Ue.KHR_DRACO_MESH_COMPRESSION:a[d]=new Vc(s,this.dracoLoader);break;case Ue.KHR_TEXTURE_TRANSFORM:a[d]=new Wc;break;case Ue.KHR_MESH_QUANTIZATION:a[d]=new jc;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function Am(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tc=class{constructor(e){this.parser=e,this.name=Ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new mn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new fn(h),c.distance=d;break;case"spot":c=new Aa(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},wc=class{constructor(){this.name=Ue.KHR_MATERIALS_UNLIT}getMaterialType(){return tt}extendParams(e,t,i){let n=[];e.color=new ge(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],wt),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,Ze))}return Promise.all(n)}},Ec=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ac=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(o,o)}return Promise.all(s)}},Rc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Cc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Ic=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],wt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ze)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Pc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Lc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(o[0],o[1],o[2],wt),Promise.all(s)}},Dc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Uc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(o[0],o[1],o[2],wt),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Ze)),Promise.all(s)}},Nc=class{constructor(e){this.parser=e,this.name=Ue.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Fc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:_t}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Bc=class{constructor(e){this.parser=e,this.name=Ue.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Oc=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zc=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kc=class{constructor(e){this.name=Ue.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,d=n.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,n.mode,n.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,u,n.mode,n.filter),p})})}else return null}},Hc=class{constructor(e){this.name=Ue.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==Vt.TRIANGLES&&c.mode!==Vt.TRIANGLE_STRIP&&c.mode!==Vt.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let m of d){let g=new xe,f=new S,v=new Ct,_=new S(1,1,1),y=new ki(m.geometry,m.material,u);for(let x=0;x<u;x++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,x),l.SCALE&&_.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,g.compose(f,v,_));for(let x in l)if(x==="_COLOR_0"){let E=l[x];y.instanceColor=new ln(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);Ke.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Td="glTF",cr=12,xd={JSON:1313821514,BIN:5130562},Gc=class{constructor(e){this.name=Ue.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,cr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Td)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-cr,s=new DataView(e,cr),a=0;for(;a<n;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===xd.JSON){let c=new Uint8Array(e,cr+a,o);this.content=i.decode(c)}else if(l===xd.BIN){let c=cr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ue.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=qc[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=qc[h]||h.toLowerCase();if(a[h]!==void 0){let u=i.accessors[e.attributes[h]],p=us[u.componentType];c[d]=p.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){n.decodeDracoFile(h,function(p){for(let m in p.attributes){let g=p.attributes[m],f=l[m];f!==void 0&&(g.normalized=f)}d(p)},o,c,wt,u)})})}},Wc=class{constructor(){this.name=Ue.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jc=class{constructor(){this.name=Ue.KHR_MESH_QUANTIZATION}},Ha=class extends Vi{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,d=(i-t)/h,u=d*d,p=u*d,m=e*c,g=m-c,f=-2*p+3*u,v=p-u,_=1-f,y=v-u+d;for(let x=0;x!==o;x++){let E=a[g+x+o],M=a[g+x+l]*h,R=a[m+x+o],C=a[m+x]*h;s[x]=_*E+y*M+f*R+v*C}return s}},Rm=new Ct,Xc=class extends Ha{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return Rm.fromArray(s).normalize().toArray(s),s}},Vt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Md={9728:It,9729:St,9984:oc,9985:Cs,9986:zn,9987:gi},bd={33071:si,33648:Ns,10497:Pt},Mc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cm={CUBICSPLINE:void 0,LINEAR:Zn,STEP:Yn},bc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Im(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rc})),r.DefaultMaterial}function vn(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ti(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Pm(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(n=!0),d.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(i){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(n){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Lm(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dm(r){let e,t=r.extensions&&r.extensions[Ue.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sc(t.attributes):e=r.indices+":"+Sc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+Sc(r.targets[i]);return e}function Sc(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Yc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Um(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Nm=new xe,Zc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Am,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator!="undefined"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||i&&n<17||s&&a<98?this.textureLoader=new wa(this.options.manager):this.textureLoader=new Ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return vn(s,o,n),Ti(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ue.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,a){i.load(Wi.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=Mc[n.type],o=us[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new st(c,a,l))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Mc[n.type],c=us[n.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=n.byteOffset||0,p=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0,g,f;if(p&&p!==d){let v=Math.floor(u/p),_="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+v+":"+n.count,y=t.cache.get(_);y||(g=new c(o,v*p,n.count*p/h),y=new is(g,p/h),t.cache.add(_,y)),f=new on(y,l,u%p/h,m)}else o===null?g=new c(n.count*l):g=new c(o,u,n.count*l),f=new st(g,l,m);if(n.sparse!==void 0){let v=Mc.SCALAR,_=us[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,E=new _(a[1],y,n.sparse.count*v),M=new c(a[2],x,n.sparse.count*l);o!==null&&(f=new st(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let R=0,C=E.length;R<C;R++){let D=E[R];if(f.setX(D,M[R*l]),l>=2&&f.setY(D,M[R*l+1]),l>=3&&f.setZ(D,M[R*l+2]),l>=4&&f.setW(D,M[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=m}return f})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let n=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=Md[u.magFilter]||St,h.minFilter=Md[u.minFilter]||gi,h.wrapS=bd[u.wrapS]||Pt,h.wrapT=bd[u.wrapT]||Pt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==St,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(u,p){let m=u;t.isImageBitmapLoader===!0&&(m=function(g){let f=new vt(g);f.needsUpdate=!0,u(f)}),t.load(Wi.resolveURL(d,s.path),m,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),Ti(d,a),d.userData.mimeType=a.mimeType||Um(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[Ue.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ue.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Ue.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new cn,Ut.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Hi,Ut.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Tt}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Ue.KHR_MATERIALS_UNLIT]){let d=n[Ue.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new ge(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],wt),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Ze)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Si);let h=s.alphaMode||bc.OPAQUE;if(h===bc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===bc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==tt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ne(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==tt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==tt){let d=s.emissiveFactor;o.emissive=new ge().setRGB(d[0],d[1],d[2],wt)}return s.emissiveTexture!==void 0&&a!==tt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ze)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),Ti(d,s),t.associations.set(d,{materials:e}),s.extensions&&vn(n,d,s),d})}createUniqueName(e){let t=Ye.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[Ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Sd(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Dm(c),d=n[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[Ue.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Sd(new ke,c,t),n[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Im(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,m=h.length;p<m;p++){let g=h[p],f=a[p],v,_=c[p];if(f.mode===Vt.TRIANGLES||f.mode===Vt.TRIANGLE_STRIP||f.mode===Vt.TRIANGLE_FAN||f.mode===void 0)v=s.isSkinnedMesh===!0?new la(g,_):new Ee(g,_),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),f.mode===Vt.TRIANGLE_STRIP?v.geometry=xc(v.geometry,Pa):f.mode===Vt.TRIANGLE_FAN&&(v.geometry=xc(v.geometry,sr));else if(f.mode===Vt.LINES)v=new pa(g,_);else if(f.mode===Vt.LINE_STRIP)v=new _i(g,_);else if(f.mode===Vt.LINE_LOOP)v=new fa(g,_);else if(f.mode===Vt.POINTS)v=new ns(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(v.geometry.morphAttributes).length>0&&Lm(v,s),v.name=t.createUniqueName(s.name||"mesh_"+e),Ti(v,s),f.extensions&&vn(n,v,f),t.assignFinalMaterial(v),d.push(v)}for(let p=0,m=d.length;p<m;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&vn(n,d[0],s),d[0];let u=new ut;s.extensions&&vn(n,u,s),t.associations.set(u,{meshes:e});for(let p=0,m=d.length;p<m;p++)u.add(d[p]);return u})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ot(rr.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new es(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ti(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new xe;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ha(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=n.channels.length;d<u;d++){let p=n.channels[d],m=n.samplers[p.sampler],g=p.target,f=g.node,v=n.parameters!==void 0?n.parameters[m.input]:m.input,_=n.parameters!==void 0?n.parameters[m.output]:m.output;g.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",_)),c.push(m),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],m=d[2],g=d[3],f=d[4],v=[];for(let _=0,y=u.length;_<y;_++){let x=u[_],E=p[_],M=m[_],R=g[_],C=f[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let D=i._createAnimationTracks(x,E,M,R,C);if(D)for(let k=0;k<D.length;k++)v.push(D[k])}return new Ta(s,void 0,v)})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Nm)});for(let p=0,m=d.length;p<m;p++)h.add(d[p]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new js:c.length>1?h=new ut:c.length===1?h=c[0]:h=new Ke,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=a),Ti(h,s),s.extensions&&vn(i,h,s),s.matrix!==void 0){let d=new xe;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return n.associations.has(h)||n.associations.set(h,{}),n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new ut;i.name&&(s.name=n.createUniqueName(i.name)),Ti(s,i),i.extensions&&vn(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);let c=h=>{let d=new Map;for(let[u,p]of n.associations)(u instanceof Ut||u instanceof vt)&&d.set(u,p);return h.traverse(u=>{let p=n.associations.get(u);p!=null&&d.set(u,p)}),d};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){let a=[],o=e.name?e.name:e.uuid,l=[];ji[s.path]===ji.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(ji[s.path]){case ji.weights:c=yi;break;case ji.rotation:c=xi;break;case ji.position:case ji.scale:c=Mi;break;default:i.itemSize===1?c=yi:c=Mi;break}let h=n.interpolation!==void 0?Cm[n.interpolation]:Zn,d=this._getArrayFromAccessor(i);for(let u=0,p=l.length;u<p;u++){let m=new c(l[u]+"."+ji[s.path],t.array,d,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Yc(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof xi?Xc:Ha;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fm(r,e,t){let i=e.attributes,n=new Lt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),o.normalized){let h=Yc(us[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new S,l=new S;for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,m=u.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),u.normalized){let g=Yc(us[u.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new Dt;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function Sd(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in i){let o=qc[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return Be.workingColorSpace!==wt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Be.workingColorSpace}" not supported.`),Ti(r,e),Fm(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Pm(r,e.targets,t):r})}var xt=[{name:"\u6731\u7802\u7EA2",hex:"#E62722",swirl:"#FF9E8A",accent:"#850C0A",glow:"#FF5E52",symbol:"ring"},{name:"\u7FE1\u7FE0\u7EFF",hex:"#12A653",swirl:"#8CF5B4",accent:"#065728",glow:"#3DF28B",symbol:"diamond"},{name:"\u5B9D\u77F3\u84DD",hex:"#1968EC",swirl:"#8CCBFF",accent:"#092F7D",glow:"#54AEFF",symbol:"star"},{name:"\u660E\u7687\u9EC4",hex:"#F7B500",swirl:"#FFF5B0",accent:"#8F5600",glow:"#FFD942",symbol:"stripe"},{name:"\u7D2B\u6676\u5170",hex:"#942AE0",swirl:"#E4B8FF",accent:"#480D78",glow:"#C778FF",symbol:"dot"},{name:"\u9752\u82B1\u767D",hex:"#F4F1E8",swirl:"#2E5CA8",accent:"#1D3E78",glow:"#D6E6FF",symbol:"porcelain"}],Ga={wild:{color:"#477f76",icon:"\u5F69",ring:"#c7fff2"},thunder:{color:"#425578",icon:"\u96F7",ring:"#c5d6ff"},lotus:{color:"#87662f",icon:"\u83B2",ring:"#f8d987"},pierce:{color:"#315260",icon:"\u7A7F",ring:"#beeaff"},twin:{color:"#283c32",icon:"\u53CC",ring:"#fff5da"},bomb:{color:"#FF4500",icon:"\u7206",ring:"#FFA726"},slow:{color:"#00B8F4",icon:"\u51B0",ring:"#B3F0FF"},reverse:{color:"#F5B800",icon:"\u56DE",ring:"#FFF2A6"},laser:{color:"#24E078",icon:"\u7784",ring:"#B8FFD6"}};function Bm(r,e,t=8){let s=document.createElement("canvas");s.width=512,s.height=256;let a=s.getContext("2d"),o=a.createLinearGradient(0,0,0,256);o.addColorStop(0,r.accent),o.addColorStop(.28,r.hex),o.addColorStop(.5,r.hex),o.addColorStop(.72,r.hex),o.addColorStop(1,r.accent),a.fillStyle=o,a.fillRect(0,0,512,256);let l=31+e*97,c=()=>(l=l*16807%2147483647)/2147483647;a.globalAlpha=.14;for(let f=0;f<18;f++){a.strokeStyle=f%2?r.swirl:r.accent,a.lineWidth=2+c()*5,a.beginPath();let v=c()*256;a.moveTo(0,v),a.bezierCurveTo(512*.33,v+(c()-.5)*44,512*.66,v+(c()-.5)*44,512,v),a.stroke()}a.strokeStyle=r.symbol==="stripe"?"#6E3B00":r.swirl,a.lineWidth=r.symbol==="porcelain"?28:22,a.globalAlpha=.52,a.beginPath();for(let f=0;f<=512;f+=6){let v=f/512*Math.PI*2,_=256*.5+Math.sin(v*2+e)*40;f===0?a.moveTo(f,_):a.lineTo(f,_)}a.stroke();let h=document.createElement("canvas");h.width=512,h.height=256;let d=h.getContext("2d");d.fillStyle="#808080",d.fillRect(0,0,512,256),d.strokeStyle="#9C9C9C",d.lineWidth=20,d.beginPath();for(let f=0;f<=512;f+=6){let v=f/512*Math.PI*2,_=256*.5+Math.sin(v*2+e)*40;f===0?d.moveTo(f,_):d.lineTo(f,_)}d.stroke(),a.globalAlpha=.86;let u=r.symbol==="porcelain"?"#1B468F":r.symbol==="stripe"?"#5E3200":"#FFFFFF";a.fillStyle=u,a.strokeStyle=u,a.lineWidth=7,d.fillStyle="#D8D8D8",d.strokeStyle="#D8D8D8",d.lineWidth=7;let p=(f,v,_,y)=>{if(r.symbol==="ring")f.beginPath(),f.arc(v,_,22,0,Math.PI*2),f.stroke(),f.beginPath(),f.arc(v,_,8,0,Math.PI*2),f.fill();else if(r.symbol==="diamond")f.beginPath(),f.moveTo(v,_-24),f.lineTo(v+20,_),f.lineTo(v,_+24),f.lineTo(v-20,_),f.closePath(),f.fill();else if(r.symbol==="star"){f.beginPath();for(let x=0;x<8;x++){let E=x*Math.PI/4,M=x%2===0?24:10,R=v+Math.cos(E)*M,C=_+Math.sin(E)*M;x===0?f.moveTo(R,C):f.lineTo(R,C)}f.closePath(),f.fill()}else r.symbol==="stripe"?f.fillRect(v-22,_-10,44,20):r.symbol==="dot"?(f.beginPath(),f.arc(v,_,20,0,Math.PI*2),f.fill()):(f.beginPath(),f.arc(v,_,22,0,Math.PI*2),f.fill(),f.fillStyle=y?"#808080":"#F4F1E8",f.beginPath(),f.arc(v,_,10,0,Math.PI*2),f.fill(),f.fillStyle=y?"#D8D8D8":u)};for(let f=0;f<4;f++){let v=(f+.5)*128,_=256*.5;p(a,v,_,!1),p(d,v,_,!0)}let m=new li(s);m.colorSpace=Ze,m.wrapS=Pt,m.wrapT=si,m.anisotropy=t;let g=new li(h);return g.wrapS=Pt,g.wrapT=si,g.anisotropy=t,{map:m,bumpMap:g}}function wd(r=8){return xt.map((e,t)=>{let{map:i,bumpMap:n}=Bm(e,t,r);return new _t({map:i,bumpMap:n,bumpScale:.018,emissive:new ge(e.hex),emissiveIntensity:t===5?.04:.12,roughness:.13,metalness:.05,clearcoat:.85,clearcoatRoughness:.06,reflectivity:.72})})}function Ed(r){let e=Ga[r],t=document.createElement("canvas");t.width=128,t.height=128;let i=t.getContext("2d"),n=i.createRadialGradient(64,64,18,64,64,62);n.addColorStop(0,e.color),n.addColorStop(.68,e.ring),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,128,128),i.beginPath(),i.arc(64,64,32,0,Math.PI*2),i.fillStyle="rgba(22, 18, 14, 0.88)",i.fill(),i.lineWidth=5,i.strokeStyle=e.ring,i.stroke(),i.fillStyle="#FFFFFF",i.font='700 36px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e.icon,64,66);let s=new li(t);s.colorSpace=Ze;let a=new Ws({map:s,transparent:!0,opacity:.92,depthTest:!1}),o=new oa(a);return o.scale.set(.84,.84,1),o.position.y=.78,o.renderOrder=20,o}var Om=["frog_turret","goal_mouth","pavilion","stone_bridge","scholar_rock","maple_tree","pine_tree","bamboo_cluster","lotus_cluster","stone_lantern","gold_coin","koi_fish","goldfish","wood_dock","garden_bench","pond_boat","willow_tree","suzhou_wall"];function zm(){let r=document.createElement("canvas");r.width=512,r.height=256;let e=r.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#6CA5BE"),t.addColorStop(.45,"#B7D8DF"),t.addColorStop(.85,"#F5E7CE"),t.addColorStop(1,"#FBEAD0"),e.fillStyle=t,e.fillRect(0,0,512,128);let i=e.createRadialGradient(148,62,4,148,62,54);i.addColorStop(0,"rgba(255,252,238,1.0)"),i.addColorStop(.28,"rgba(255,236,192,0.75)"),i.addColorStop(1,"rgba(255,236,192,0)"),e.fillStyle=i,e.fillRect(80,0,140,128),e.fillStyle="rgba(255,250,240,0.35)",e.beginPath(),e.ellipse(340,58,72,18,0,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(420,74,54,14,0,0,Math.PI*2),e.fill();let n=e.createLinearGradient(0,128,0,256);n.addColorStop(0,"#3C6E67"),n.addColorStop(.5,"#26534D"),n.addColorStop(1,"#142E2C"),e.fillStyle=n,e.fillRect(0,128,512,128);let s=new li(r);return s.mapping=Us,s.colorSpace=Ze,s}function Kc(r,e){let t=document.createElement("canvas");t.width=t.height=r;let i=127;e(t.getContext("2d"),()=>(i=i*16807%2147483647)/2147483647);let n=new li(t);return n.colorSpace=Ze,n.wrapS=n.wrapT=Pt,n}function km(r,e){return Kc(1024,(t,i)=>{t.translate(512,512),t.scale(1024/26,1024/18);let n=t.createRadialGradient(-4,-2,0,0,0,14);n.addColorStop(0,e?"#204956":"#659286"),n.addColorStop(.64,e?"#132932":"#23564f"),n.addColorStop(1,"#0a2426"),t.fillStyle=n,t.fillRect(-13,-9,26,18);for(let s=0;s<160;s++){let a=i()*24-12,o=i()*16-8;t.fillStyle=e?"rgba(18,46,56,0.22)":s%3===0?"rgba(165,190,170,0.12)":s%3===1?"rgba(32,74,64,0.18)":"rgba(128,142,118,0.11)",t.beginPath(),t.ellipse(a,o,.14+i()*.26,.09+i()*.18,i()*Math.PI,0,Math.PI*2),t.fill()}for(let s=0;s<6800;s++){let a=i()*26-13,o=i()*18-9;t.fillStyle=s%4?"#b8e4bf16":"#06242217",t.fillRect(a,o,i()*.37,.009+i()*.022)}t.lineJoin="round",t.beginPath();for(let s of r.samples)t.lineTo(s.x+.12,s.z+.12);for(let s=0;s<12;s++)t.strokeStyle="#04191b13",t.lineWidth=1.77+s*.083,t.stroke();for(let[s,a]of[[0,0],[4.5,1.3],[-3.4,-1.7],[-8,2]])for(let o=0;o<4;o++)t.beginPath(),t.ellipse(s,a,1.3+o*.16,1.1+o*.16,0,o*1.6,o*1.6+3),t.strokeStyle="#e3f3d54a",t.lineWidth=.024,t.stroke()})}function Hm(r,e=8){let t=Kc(1024,(i,n)=>{i.fillStyle="#132a26",i.fillRect(0,0,1024,1024);for(let s=0;s<16;s++)for(let a=-1;a<8;a++){let o=a*128+64*(s%2),l=s*64;i.fillStyle=r?["#1a302f","#182d2d","#1d3331"][Math.floor(n()*3)]:["#2d443d","#314841","#2b3f3b","#364b43","#2f463f"][Math.floor(n()*5)],i.fillRect(o+1,l+1,125,61),i.fillStyle="#b8c9aa24",i.fillRect(o+1,l+1,125,2),i.fillStyle="#0c1a1844",i.fillRect(o+1,l+60,125,2),n()<.35&&(i.fillStyle="#2449312e",i.fillRect(o+n()*90,l+52,18+n()*26,10))}for(let s=0;s<55e3;s++)i.fillStyle=s%2?"#c2c2a418":"#0c181a24",i.fillRect(n()*1024,n()*1024,1+n()*4,1.2)});return t.anisotropy=e,t}function Gm(r=8){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");t.fillStyle="#635e4c",t.fillRect(0,0,512,512);let i=73,n=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<4200;o++)t.fillStyle=o%2?"rgba(255,248,228,0.06)":"rgba(18,22,20,0.09)",t.fillRect(n()*512,n()*512,2+n()*6,2);t.fillStyle="#132828",t.fillRect(76,0,360,512);let s=t.createLinearGradient(76,0,436,0);s.addColorStop(0,"rgba(4,12,12,0.55)"),s.addColorStop(.14,"rgba(20,42,42,0)"),s.addColorStop(.86,"rgba(20,42,42,0)"),s.addColorStop(1,"rgba(4,12,12,0.55)"),t.fillStyle=s,t.fillRect(76,0,360,512),t.fillStyle="#b49760",t.fillRect(74,0,9,512),t.fillRect(429,0,9,512),t.fillStyle="#e5cb8b",t.fillRect(77,0,3,512),t.fillRect(432,0,3,512),t.fillStyle="#D9B462",t.fillRect(252,0,8,512),t.fillStyle="#FFF0BC",t.fillRect(255,0,2,512),t.strokeStyle="rgba(14, 18, 22, 0.36)",t.lineWidth=3;for(let o=0;o<512;o+=128)t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke(),t.strokeStyle="rgba(255, 246, 220, 0.12)",t.beginPath(),t.moveTo(0,o+3),t.lineTo(512,o+3),t.stroke(),t.strokeStyle="rgba(14, 18, 22, 0.36)";let a=new li(e);return a.colorSpace=Ze,a.wrapS=Pt,a.wrapT=Pt,a.anisotropy=r,a}var Va=class{constructor(e){this.canvas=e;try{this.renderer=new Hs({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{this.renderer=new Hs({canvas:e,antialias:!1})}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Hu,this.renderer.toneMapping=Vu,this.renderer.toneMappingExposure=.91,this.renderer.outputColorSpace=Ze,this.scene=new Vs;let t=new ts(this.renderer),i=zm();this.envRT=t.fromEquirectangular(i),i.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.56,t.dispose(),this.camera=new ot(36,window.innerWidth/window.innerHeight,.1,160),this.baseCamPos=new S(0,22,13),this.baseCamLook=new S(0,0,.1),this.maxAniso=Math.min(8,this.renderer.capabilities.getMaxAnisotropy?this.renderer.capabilities.getMaxAnisotropy():4),this.wind={value:0},this.seasonVal={value:0},this.pond=new za,this.loader=new ka,this.prototypes=new Map,this.marbleGeo=new Gi(it,36,26),this.marbleGeo.userData.shared=!0,this._sharedRingGeo=new dn(.22,.38,28),this._sharedRingGeo.userData.shared=!0,this._sharedSparkGeo=new er(.14,0),this._sharedSparkGeo.userData.shared=!0,this._sharedFlashGeo=new Gi(it*1.15,14,10),this._sharedFlashGeo.userData.shared=!0,this._sharedFrostGeo=new Qs(it*1.12,1),this._sharedFrostGeo.userData.shared=!0,this._frostMat=new _t({color:"#D8F5FF",emissive:"#58BFE6",emissiveIntensity:.24,transparent:!0,opacity:.54,roughness:.12,metalness:.05,clearcoat:.95,depthWrite:!1}),this._tmpAxis=new S,this._tmpPos=new S,this._tmpQuat=new Ct,this._tmpScale=new S,this._tmpMat4=new xe,this._tmpTitlePos=new S,this._tmpTitleLook=new S,this._tmpCamPos=new S,this._tmpCamLook=new S,this.marbleMats=wd(this.maxAniso),this.trackTex=Gm(this.maxAniso),this._setupLights(),this._setupGroups(),this.marbleInstanced=[],this.frostInstanced=null,this.powerUpOverlays=new Map,this.shotMeshes=new Map,this.particles=[],this.rings=[],this.flashes=[],this.fxTimed=[],this.lanternLights=[],this.floaters=[],this.surfacePetals=[],this.fishSwimmers=[],this.goalEyes=[],this.titleCameraMode=!0,this.camTransition=0,this.introCamTimer=0,this.isNightMood=!1,this.victoryDanceTimer=0,this.victoryTrail=null,this.elapsed=0,this.frogGroup=null,this.frogRecoil=0,this.frogAngle=0,this.frogSwapSpin=0,this.activeMouthMarble=null,this.mouthTechniqueHalo=null,this.nextBackMarble=null,this.goalGroup=null,this.goalJaw=null,this.coinMesh=null,this._setupAimVisuals(),this.shakeMag=0,this.onResize=this.fitCamera.bind(this),window.addEventListener("resize",this.onResize)}_setupLights(){this.hemi=new Ea("#F0F9FF","#789870",.95),this.scene.add(this.hemi),this.sun=new mn("#FFF5E1",2.05),this.sun.position.set(-16,15,-8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=58;let e=15.8;this.sun.shadow.camera.left=-e,this.sun.shadow.camera.right=e,this.sun.shadow.camera.top=e,this.sun.shadow.camera.bottom=-e,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,this.scene.add(this.sun),this.rim=new mn("#AED8FF",.54),this.rim.position.set(-14,10,-12),this.scene.add(this.rim)}_setupGroups(){this.worldGroup=new ut,this.trackGroup=new ut,this.marbleGroup=new ut,this.fxGroup=new ut,this.scene.add(this.worldGroup,this.trackGroup,this.marbleGroup,this.fxGroup);let e=56,t=new Float32Array(e*3);for(let n=0;n<e;n++)t[n*3]=(Math.random()-.5)*28,t[n*3+1]=.8+Math.random()*5,t[n*3+2]=(Math.random()-.5)*18;let i=new ke;i.setAttribute("position",new st(t,3)),this.atmoMat=new cn({color:"#FFF2DC",size:.16,transparent:!0,opacity:.65,depthWrite:!1}),this.atmoPoints=new ns(i,this.atmoMat),this.scene.add(this.atmoPoints)}_setupAimVisuals(){this.aimGroup=new ut,this.aimGroup.visible=!1,this.scene.add(this.aimGroup),this.aimDots=[];let e=new Gi(.145,10,8);this.aimDotMat=new tt({color:"#FFFFFF",transparent:!0,opacity:.94});for(let n=0;n<24;n++){let s=new Ee(e,this.aimDotMat);this.aimGroup.add(s),this.aimDots.push(s)}this.aimGhostMat=new tt({color:"#FFFFFF",transparent:!0,opacity:.48}),this.aimGhostSphere=new Ee(new Gi(it*.98,18,14),this.aimGhostMat),this.aimGroup.add(this.aimGhostSphere);let t=new dn(.56,.74,26);this.aimRingMat=new tt({color:"#FFFFFF",transparent:!0,opacity:.96,side:Si}),this.aimTargetRing=new Ee(t,this.aimRingMat),this.aimTargetRing.rotation.x=-Math.PI/2,this.aimGroup.add(this.aimTargetRing),this.matchGlowRings=[];let i=new dn(.6,.78,24);this.matchGlowMat=new tt({color:"#F5D67B",transparent:!0,opacity:.85,side:Si});for(let n=0;n<8;n++){let s=new Ee(i,this.matchGlowMat);s.rotation.x=-Math.PI/2,s.visible=!1,this.aimGroup.add(s),this.matchGlowRings.push(s)}}async preloadAssets(){let e=["frog_turret","goal_mouth","gold_coin","stone_bridge"],t=0;stage("\u6B63\u5728\u51C6\u5907\u5EAD\u9662 0 / 4");let i=async a=>{let o=new AbortController,l=setTimeout(()=>o.abort(),9800);try{let c=await fetch("./models/courtyard/"+a+".glb",{signal:o.signal});if(!c.ok)throw Error(a);let{scene:h}=await this.loader.parseAsync(await c.arrayBuffer(),"");if(["willow_tree","pond_boat","frog_turret","pavilion","pine_tree","maple_tree","stone_bridge","bamboo_cluster","suzhou_wall"].includes(a)){h.updateMatrixWorld(!0);let d=new Map;h.traverse(u=>{if(!u.isMesh)return;d.has(u.material)||d.set(u.material,[]);let p=u.geometry.clone().applyMatrix4(u.matrixWorld);for(let m of Object.keys(p.attributes))["position","normal"].includes(m)||p.deleteAttribute(m);d.get(u.material).push(p.index?p.toNonIndexed():p)}),h.clear();for(let[u,p]of d)h.add(new Ee(yd(p),u))}return h.traverse(d=>{d.isMesh&&(d.castShadow=d.receiveShadow=!0,vd(d.material,this.wind,this.seasonVal),d.geometry.userData.shared=!0)}),this.prototypes.set(a,h),h}finally{clearTimeout(l)}};await Promise.all(e.map(async a=>{await i(a),stage("\u6B63\u5728\u51C6\u5907\u5EAD\u9662 "+ ++t+" / 4")}));let n=Om.filter(a=>!e.includes(a));for(let a of n){let o=new ut;o.userData.waiting=a,this.prototypes.set(a,o)}let s=async()=>{for(;n.length;){let a=n.shift();try{let o=await i(a).catch(async()=>(await new Promise(l=>setTimeout(l,300)),i(a)));for(let l of this.worldGroup.children)l.userData.waiting===a&&l.add(o.clone(!0));this.pond.invalidate(),await new Promise(l=>requestAnimationFrame(l))}catch{console.warn("\u88C5\u9970\u6682\u4E0D\u53EF\u7528",a)}}};this.decorationsReady=s()}_clearGroup(e){let t=new Set;for(e.traverse(i=>{var n,s;if(!(!i.geometry||i.geometry===this.marbleGeo||i.geometry.userData.shared)){if(i.isInstancedMesh&&i.dispose(),i.isSprite){i.material.map.dispose(),i.material.dispose();return}(n=i.material)!=null&&n.map&&i.material.map!==this.trackTex&&i.material.map.dispose();for(let a of[i.geometry,i.material].flat())a&&!((s=a.userData)!=null&&s.shared)&&!t.has(a)&&(a.dispose(),t.add(a))}});e.children.length>0;)e.remove(e.children[0])}buildLevelScene(e){this.renderer.shadowMap.autoUpdate=!0,this._clearGroup(this.worldGroup),this._clearGroup(this.trackGroup),this._clearGroup(this.marbleGroup),this._clearGroup(this.fxGroup),this.marbleInstanced=this.marbleMats.map(P=>{let N=new ki(this.marbleGeo,P,200);return N.castShadow=!0,N.receiveShadow=!0,N.frustumCulled=!1,N.count=0,this.marbleGroup.add(N),N}),this.frostInstanced=new ki(this._sharedFrostGeo,this._frostMat,48),this.frostInstanced.frustumCulled=!1,this.frostInstanced.count=0,this.marbleGroup.add(this.frostInstanced),this.powerUpOverlays.clear(),this.shotMeshes.clear(),this.particles=[],this.particlePool=[],this.rings=[],this.ringPool=[],this.flashes=[],this.flashPool=[],this.fxTimed=[],this._sparkMatCache=this._sparkMatCache||new Map,this.feverSparkAcc=0,this.lanternLights=[],this.floaters=[],this.surfacePetals=[],this.fishSwimmers=[],this.goalEyes=[],this.coinMesh=null,this.victoryDanceTimer=0,this.victoryTrail=null;let t=e.cfg;this.season=t.season,this.isNightMood=t.mood==="night",this.introCamTimer=this.titleCameraMode?0:.72,this.seasonVal.value=t.season==="\u6625"?1:t.season==="\u79CB"?2:t.season==="\u51AC"?3:0;let i=t.season==="\u51AC";this.atmoMat.size=i?.13:this.isNightMood?.22:.09,this.atmoMat.opacity=i?.86:this.isNightMood?.88:.5;let n=ar[t.mood]||ar.daylight;this.scene.background=new ge(n.sky),this.scene.fog=new Gs(n.fog,t.mood==="night"?.012:.0085),this.sun.color.set(n.sunColor),this.sun.intensity=n.sunIntensity,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemiIntensity*.78,this.atmoMat.color.set(t.season==="\u6625"?"#ffced2":t.mood==="night"?"#FFE28A":t.mood==="autumn"?"#FFB59E":"#FFF7E8"),this.waterTex=km(e.track,t.mood==="night"),this.waterTex.anisotropy=this.maxAniso;let s=new _t({map:this.waterTex,roughness:.12,metalness:.14,clearcoat:.94,clearcoatRoughness:.08});this.pond.bind(s),this.waterMesh=new Ee(new zi(26,18),s),this.waterMesh.rotation.x=-Math.PI/2,this.waterMesh.position.y=-.05,this.waterMesh.receiveShadow=!0,this.worldGroup.add(this.waterMesh);let a=Hm(t.mood==="night",this.maxAniso),o=new Tt({map:a,roughness:.88});i&&(o.map=null,a.dispose(),o.color.set("#abbcbc")),t.season==="\u79CB"&&o.color.set("#e5b582"),t.season==="\u6625"&&this.hemi.color.set("#fff0ec");let l=new Tt({color:t.mood==="night"?"#6D7884":"#766f5f",roughness:.72}),c=[{pos:[0,-.1,-15.6],size:[92,.72,16]},{pos:[0,-.1,15.6],size:[92,.72,16]},{pos:[-23.4,-.1,0],size:[22,.72,16]},{pos:[23.4,-.1,0],size:[22,.72,16]}];for(let P of c){let N=new Ee(new ai(...P.size),o),j=N.geometry.attributes.uv;for(let q=0;q<j.count;q++)j.setXY(q,j.getX(q)*P.size[0]/10,j.getY(q)*P.size[2]/10);N.position.set(...P.pos),N.receiveShadow=!0,this.worldGroup.add(N)}let h=[{pos:[0,.25,-7.6],size:[25.2,.3,.52]},{pos:[0,.25,7.6],size:[25.2,.3,.52]},{pos:[-12.4,.25,0],size:[.52,.3,15.7]},{pos:[12.4,.25,0],size:[.52,.3,15.7]}];for(let P of h){let N=new Ee(new ai(...P.size),l);N.position.set(...P.pos),N.castShadow=!0,N.receiveShadow=!0,this.worldGroup.add(N)}this._buildCarvedStoneTrack(e.track,t.mood==="night");for(let P of e.track.bridgeZones){let N=this.prototypes.get("stone_bridge").clone(!0);N.position.set(P.x,-.02,P.z),N.rotation.y=P.angle,N.scale.setScalar(1),this.worldGroup.add(N)}let d=e.track.sampleAt(e.track.totalLength),u=this.prototypes.get("goal_mouth").clone(!0);u.position.set(d.x,0,d.z),u.rotation.y=Math.atan2(-d.tx,-d.tz),u.scale.setScalar(1.12),this.worldGroup.add(u),this.goalGroup=u,this.goalJaw=null,this.goalEyes=[],u.traverse(P=>{P.name&&P.name.startsWith("GoalJaw")&&(this.goalJaw=P),P.isMesh&&P.name&&P.name.startsWith("GoalEye")&&(P.material=P.material.clone(),this.goalEyes.push(P))});let p=e.track.sampleAt(0),m=new Ee(new pn(.84,.18,10,20,Math.PI),new Tt({color:"#7D817D",roughness:.78}));m.position.set(p.x,.22,p.z),m.rotation.y=Math.atan2(p.tx,p.tz),this.worldGroup.add(m);let g=t.mood==="night",f=Kc(128,P=>{let N=P.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"#fff3b7"),N.addColorStop(.15,"#ffb34e9a"),N.addColorStop(.45,"#f0892938"),N.addColorStop(1,"#d7681d00"),P.fillStyle=N,P.fillRect(0,0,128,128)}),v=new tt({map:f,transparent:!0,opacity:g?.84:.19,depthWrite:!1,blending:ac,toneMapped:!1}),_=new zi(1,1),y=[];for(let P of[-8.8,0,8.8])y.push({type:"suzhou_wall",x:P,z:-9.9,scale:.96,rotY:0});for(let P of[-1,1])["pine_tree","scholar_rock","bamboo_cluster","pine_tree","stone_lantern","maple_tree"].forEach((N,j)=>{y.push({type:N,x:P*(14.2+j%2*1.6),z:j*3.1-7.9,scale:j===3?1.6:1.04,rotY:j*.8})});let x=(P,N)=>{let j=999;for(let q=0;q<e.track.samples.length;q+=3){let $=e.track.samples[q],K=Math.hypot($.x-P,$.z-N);K<j&&(j=K)}return j},E=(P,N)=>{let j=999;for(let q of e.track.bridgeZones){let $=Math.hypot(q.x-P,q.z-N);$<j&&(j=$)}return j},M=(P,N)=>{if(x(P,N)>=2.35&&E(P,N)>=3.6)return{x:P,z:N};let j=P>=0?1:-1,q=N>=0?1:-1,$=[{x:j*13,z:q*6.5},{x:j*13.4,z:q*7.2},{x:j*12.2,z:q*7.8},{x:-j*13,z:q*6.5},{x:j*13,z:-q*6.5}],K=$[0],ce=-1;for(let fe of $){let J=Math.min(x(fe.x,fe.z),E(fe.x,fe.z)*.72);J>ce&&(ce=J,K=fe)}return K};for(let P of[...t.props||[],...y]){let N={garden_bush:"bamboo_cluster",garden_flower:"stone_lantern"},j=P.type==="maple_tree"&&["\u590F","\u51AC"].includes(t.season)?"pine_tree":P.type==="pine_tree"&&t.season==="\u79CB"?"maple_tree":P.type,q=this.prototypes.get(N[j]||j);if(!q)continue;let $=P.x,K=P.z;if(P.type==="pavilion"){let J=M($,K);$=J.x,K=J.z}let ce=q.clone(!0),fe=P.type==="lotus_cluster"?-.01:P.type==="pond_boat"?.025:P.type==="wood_dock"?.28:P.type==="pavilion"&&(Math.abs($)>12.3||Math.abs(K)>7.4)?.26:0;if(ce.position.set($,fe,K),ce.rotation.y=P.rotY||0,ce.scale.setScalar((P.scale||1)*(P.type==="garden_bush"?.58:P.type==="garden_flower"?.66:1)),this.worldGroup.add(ce),/_tree$|bamboo_cluster/.test(P.type)){let J=Math.abs($)>12.35||Math.abs(K)>7.55,se=(P.type==="bamboo_cluster"?.69:.85)*ce.scale.x,oe=new Ee(new rs(se,se*1.07,.42,12),new Tt({color:"#54534a",roughness:.89}));oe.position.set($,J?.15:-.12,K),ce.position.y=oe.position.y+.18;let he=new Ee(new ss(se*.84,12),new Tt({color:"#233a2b"}));he.rotation.x=-Math.PI/2,he.position.y=.216,oe.add(he),oe.receiveShadow=he.receiveShadow=!0,this.worldGroup.add(oe);let le=new Tt({color:"#465543",roughness:1}),A=new ki(new Zs(1,0),le,8),w=new Ke;for(let B=0;B<8;B++){let F=$+B*2.39,I=se*(.54+.22*Math.sin(B*3.1));w.position.set(Math.sin(F)*I,.21,Math.cos(F)*I),w.scale.set(.12+.09*Math.sin(B),.08+.07*Math.cos(B),.17),w.rotation.set(.1,F,.15),w.updateMatrix(),A.setMatrixAt(B,w.matrix)}oe.add(A)}if((P.type==="lotus_cluster"||P.type==="pond_boat")&&this.floaters.push({obj:ce,baseY:fe,phase:Math.random()*Math.PI*2,isBoat:P.type==="pond_boat"}),Math.abs($)<14&&(P.type==="stone_lantern"||P.type==="pavilion")){let J=g?3:2;if(this.lanternLights.length<J){let he=new fn("#FFB75E",n.lanternIntensity,P.type==="pavilion"?11.5:7.5,1.5);he.position.set($,P.type==="pavilion"?2.4:1.4,K),this.worldGroup.add(he),this.lanternLights.push({light:he,base:n.lanternIntensity,phase:Math.random()*6})}let se=new Ee(_,v);se.rotation.x=-Math.PI/2,se.position.set($,Math.abs(K)>7.5?.43:.018,K),se.scale.setScalar(P.type==="pavilion"?8:4.7),this.worldGroup.add(se);let oe=new Ee(_,v);oe.position.set($,(P.type==="pavilion"?2.4:1.4)+.26,K),oe.rotation.x=-Math.PI/3,oe.scale.setScalar(P.type==="pavilion"?3.5:2.2),this.worldGroup.add(oe)}}let R=this.prototypes.get("koi_fish"),C=this.prototypes.get("goldfish"),D=[{proto:R,cx:-3.2,cz:1.8,rx:2.5,rz:1.4,speed:.4,phase:0,scale:1},{proto:C,cx:3.8,cz:-1.4,rx:2.2,rz:1.2,speed:-.45,phase:1.7,scale:.92},{proto:R,cx:.4,cz:4.6,rx:3.4,rz:.9,speed:.33,phase:3.8,scale:.85},{proto:C,cx:-6,cz:-4.2,rx:1.6,rz:1,speed:.48,phase:5.1,scale:.85}];for(let P of D){if(!P.proto)continue;let N=P.proto.clone(!0);N.scale.setScalar(P.scale),this.worldGroup.add(N),this.fishSwimmers.push({mesh:N,dartTimer:0,...P})}let k=t.season==="\u79CB"?"#D65A38":t.season==="\u51AC"?"#EBF3F6":t.season==="\u6625"?"#F8C6D0":"#F4D8DC",W=new ss(.14,6),G=new tt({color:k,transparent:!0,opacity:.72,side:Si});for(let P=0;P<14;P++){let N=new Ee(W,G);N.rotation.x=-Math.PI/2;let j=Math.sin(P*17.3)*.5*19.5,q=Math.cos(P*11.7)*.5*11.5;N.position.set(j,.008,q),N.scale.set(1.2,.72,1),this.worldGroup.add(N),this.surfacePetals.push({mesh:N,baseX:j,baseZ:q,phase:P*1.37,drift:.25+P%4*.09})}this.frogGroup=this.prototypes.get("frog_turret").clone(!0),this.frogGroup.position.set(e.turretPos.x,0,e.turretPos.z),this.frogGroup.scale.setScalar(1.22),this.worldGroup.add(this.frogGroup),this.activeMouthMarble=new Ee(this.marbleGeo,this.marbleMats[e.currentColor]),this.activeMouthMarble.position.set(0,.56,.8),this.activeMouthMarble.scale.setScalar(.84),this.activeMouthMarble.castShadow=!0,this.frogGroup.add(this.activeMouthMarble),this.mouthTechniqueHalo=new Ee(new pn(it*1.06,.065,10,28),new tt({color:"#c7fff2",transparent:!0,opacity:.92})),this.mouthTechniqueHalo.position.set(0,.56,.8),this.mouthTechniqueHalo.rotation.x=Math.PI/2,this.mouthTechniqueHalo.visible=!1,this.frogGroup.add(this.mouthTechniqueHalo),this.nextBackMarble=new Ee(this.marbleGeo,this.marbleMats[e.nextColor]),this.nextBackMarble.position.set(0,1.02,-.18),this.nextBackMarble.scale.setScalar(.54),this.nextBackMarble.castShadow=!0,this.frogGroup.add(this.nextBackMarble),this.fitCamera()}_buildCarvedStoneTrack(e,t){let i=e.samples,n=i.length,s=.8,a=.2,o=[],l=[],c=[],h=[{off:-(s+a),y:-.06,u:0},{off:-s,y:.3,u:.14},{off:-s+.16,y:.12,u:.22},{off:s-.16,y:.12,u:.78},{off:s,y:.3,u:.86},{off:s+a,y:-.06,u:1}],d=h.length;for(let g=0;g<n;g++){let f=i[g],v=-f.tz,_=f.tx,y=f.s*.42;for(let x=0;x<d;x++){let E=h[x];o.push(f.x+v*E.off,E.y,f.z+_*E.off),l.push(E.u,y)}if(g<n-1)for(let x=0;x<d-1;x++){let E=g*d+x,M=E+1,R=(g+1)*d+x,C=R+1;c.push(E,M,R,M,C,R)}}let u=new ke;u.setAttribute("position",new be(o,3)),u.setAttribute("uv",new be(l,2)),u.setIndex(c),u.computeVertexNormals();let p=new Tt({map:this.trackTex,color:t?"#B8C8DB":"#FAF6EE",roughness:.62,metalness:.08,side:Si}),m=new Ee(u,p);m.receiveShadow=!0,m.castShadow=!0,this.trackGroup.add(m)}fitCamera(){let e=window.innerWidth,t=Math.max(1,window.innerHeight),i=e/t;this.camera.aspect=i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1),this.pond.invalidate();let n=rr.degToRad(this.camera.fov),s=Math.tan(n/2),a=s*i,o=i>=.85&&i<=1.38,l=24,c=15.2,h=l*(o?.505:.52)/a,d=c*(o?.6:.64)/s,u=Math.max(h,d,18),p=rr.degToRad(o?62:57),m=o?.35:.15;this.baseCamLook.set(0,0,m),this.baseCamPos.set(0,u*Math.sin(p),m+u*Math.cos(p)),this.titleCameraMode||(this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLook))}setTitleCameraMode(e){this.titleCameraMode=!!e}setFrogAim(e){this.frogAngle=e}applyEndlessSeason(e){let t=[{season:"\u6625",mood:"mist",val:1,atmo:"#FFCED2"},{season:"\u590F",mood:"daylight",val:0,atmo:"#FFF7E8"},{season:"\u79CB",mood:"autumn",val:2,atmo:"#FFB59E"},{season:"\u51AC",mood:"mist",val:3,atmo:"#F2F9FC"},{season:"\u591C",mood:"night",val:0,atmo:"#FFE38A"}],i=t[e%t.length];this.season=i.season,this.isNightMood=i.mood==="night",this.seasonVal.value=i.val;let n=ar[i.mood]||ar.daylight;this.scene.background=new ge(n.sky),this.scene.fog=new Gs(n.fog,this.isNightMood?.012:.0085),this.sun.color.set(n.sunColor),this.sun.intensity=n.sunIntensity,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemiIntensity*.78,this.atmoMat.color.set(i.atmo),this.atmoMat.size=i.season==="\u51AC"?.13:this.isNightMood?.22:.09;for(let s of this.lanternLights)s.base=n.lanternIntensity;this.pond.invalidate()}updateAimPreview(e){if(!e){this.aimGroup.visible=!1;return}this.aimGroup.visible=!0;let t=e.willMatch?"#F6D97E":xt[e.color%xt.length].glow;this.aimDotMat.color.set(t),this.aimGhostMat.color.set(xt[e.color%xt.length].hex),this.aimRingMat.color.set(t);let i=e.origin.x,n=e.origin.z,s=e.end.x,a=e.end.z,o=Math.hypot(s-i,a-n),l=.62,c=this.elapsed*4.2%1,h=this.aimDots.length;for(let p=0;p<h;p++){let m=(p+c)/h,g=m*o,f=this.aimDots[p];g<.3||g>o-.15?f.visible=!1:(f.visible=!0,f.position.set(i+(s-i)*m,l,n+(a-n)*m),f.scale.setScalar(1.05-m*.32))}if(e.insertPos){this.aimGhostSphere.visible=!0,this.aimGhostSphere.position.set(e.insertPos.x,it+.12,e.insertPos.z),this.aimTargetRing.visible=!0,this.aimTargetRing.position.set(e.insertPos.x,.18,e.insertPos.z);let p=1+Math.sin(this.elapsed*12)*.1;this.aimTargetRing.scale.set(p,p,1)}else this.aimGhostSphere.visible=!1,this.aimTargetRing.visible=!0,this.aimTargetRing.position.set(s,.18,a),this.aimTargetRing.scale.set(.85,.85,1);let d=e.willMatch&&e.matchPositions?e.matchPositions:[],u=1+Math.sin(this.elapsed*10)*.12;for(let p=0;p<this.matchGlowRings.length;p++){let m=this.matchGlowRings[p];p<d.length?(m.visible=!0,m.position.set(d[p].x,.19,d[p].z),m.scale.set(u,u,1)):m.visible=!1}}_getOrCreatePowerUpOverlay(e){let t=this.powerUpOverlays.get(e.id);if(t)return t;t=new ut;let i=Ga[e.powerUp],n=new Ee(new pn(it*1.14,.065,8,24),new tt({color:i.ring}));return n.rotation.x=Math.PI/2,t.add(n),t.userData.halo=n,t.add(Ed(e.powerUp)),this.marbleGroup.add(t),this.powerUpOverlays.set(e.id,t),t}_getSparkMat(e){this._sparkMatCache||(this._sparkMatCache=new Map);let t=this._sparkMatCache.get(e);return t||(t=new Tt({color:e,emissive:e,emissiveIntensity:.62,roughness:.14,metalness:.35}),t.userData.shared=!0,this._sparkMatCache.set(e,t)),t}spawnClearFlash(e,t,i){if(this.flashes.length>=22)return;let n=this.flashPool.pop();if(!n){let s=new tt({color:"#FFFDF2",transparent:!0,opacity:.96,depthWrite:!1});n=new Ee(this._sharedFlashGeo,s)}n.visible=!0,n.material.opacity=.96,n.material.color.set(i||"#FFFDF2"),n.scale.setScalar(1),n.position.set(e,it+.14,t),n.parent||this.fxGroup.add(n),this.flashes.push({mesh:n,life:0,maxLife:.12})}spawnChainArc(e,t,i,n,s="bomb"){let a=s==="thunder"?"#A8E4FF":s==="lotus"?"#FFE68A":"#FF9642",o=[],l=6;for(let u=0;u<=l;u++){let p=u/l,m=.85+Math.sin(p*Math.PI)*1.15,g=u===0||u===l?0:(Math.random()-.5)*.42,f=u===0||u===l?0:(Math.random()-.5)*.42;o.push(new S(e+(i-e)*p+g,m,t+(n-t)*p+f))}let c=new ke().setFromPoints(o),h=new Hi({color:a,transparent:!0,opacity:1}),d=new _i(c,h);this.fxGroup.add(d),this.fxTimed.push({obj:d,life:0,maxLife:.26,kind:"bolt"})}spawnLightningChain(e,t,i){if(!(!i||i.length===0))for(let n of i){let s=[];for(let h=0;h<=6;h++){let d=h/6,u=h===0||h===6?0:(Math.random()-.5)*.65,p=h===0||h===6?0:(Math.random()-.5)*.65;s.push(new S(e+(n.x-e)*d+u,.92+Math.sin(d*Math.PI)*.55,t+(n.z-t)*d+p))}let o=new ke().setFromPoints(s),l=new Hi({color:"#D4F2FF",transparent:!0,opacity:.98}),c=new _i(o,l);this.fxGroup.add(c),this.fxTimed.push({obj:c,life:0,maxLife:.28,kind:"bolt"})}}spawnLotusBloomFX(e,t){let i=new ut;i.position.set(e,.35,t);let n=new Ys(.45,1.45,5),s=new tt({color:"#F7DF8A",transparent:!0,opacity:.85,blending:ac,depthWrite:!1});for(let a=0;a<8;a++){let o=a/8*Math.PI*2,l=new Ee(n,s);l.position.set(Math.cos(o)*.55,.25,Math.sin(o)*.55),l.rotation.z=-Math.PI*.34,l.rotation.y=-o,i.add(l)}this.fxGroup.add(i),this.fxTimed.push({obj:i,life:0,maxLife:.56,kind:"lotus"})}_spawnPooledRing(e,t,i,n,s,a=.36,o=0,l=.9){if(this.rings.length>=30)return;let c=this.ringPool.pop();if(!c){let h=new tt({color:n,transparent:!0,opacity:l,side:Si,depthWrite:!1});c=new Ee(this._sharedRingGeo,h),c.rotation.x=-Math.PI/2}c.visible=o>=0,c.material.color.set(n),c.material.opacity=l,c.scale.set(.4,.4,1),c.position.set(e,t,i),c.parent||this.fxGroup.add(c),this.rings.push({mesh:c,life:o,maxLife:a,maxScale:s,baseOpacity:l})}triggerSplash(e,t){for(let i=0;i<2;i++)this._spawnPooledRing(e,.025,t,"#E2F7F2",3+i*1.2,.52,-i*.09,.85-i*.22);this.spawnExplosion(e,t,"#D7F5EE",5,1,.12);for(let i of this.fishSwimmers)Math.hypot(i.mesh.position.x-e,i.mesh.position.z-t)<5.5&&(i.dartTimer=1.25)}spawnExplosion(e,t,i,n=12,s=1.7,a=.62){this._spawnPooledRing(e,a,t,i,s*2.25,.36,0,.9),s>=2.2&&this._spawnPooledRing(e,a+.04,t,"#FFF6D4",s*1.45,.24,0,.95);let o=Math.max(0,150-this.particles.length),l=Math.min(n,o);if(l<=0)return;let c=this._getSparkMat(i);for(let h=0;h<l;h++){let d=this.particlePool.pop();d?d.material=c:d=new Ee(this._sharedSparkGeo,c),d.visible=!0,d.scale.set(.55,1.4,.72),d.position.set(e,a,t);let u=Math.random()*Math.PI*2,p=2.8+Math.random()*5,m=3.4+Math.random()*4.4;d.parent||this.fxGroup.add(d),this.particles.push({mesh:d,vx:Math.cos(u)*p,vy:m,vz:Math.sin(u)*p,life:0,maxLife:.44+Math.random()*.24})}}triggerVictoryCelebration(e=null){this.victoryDanceTimer=3,this.spawnExplosion(0,0,"#ffe7a7",16,3.2,1),e&&e.track&&(this.victoryTrail={track:e.track,s:0,stepAcc:0})}triggerRecoil(){this.frogRecoil=1}triggerSwapSpin(){this.frogSwapSpin=1}triggerShake(e=.22){this.shakeMag=Math.max(this.shakeMag,e)}projectToScreen(e,t,i){let n=new S(e,t,i).project(this.camera);return{x:(n.x*.5+.5)*window.innerWidth,y:(-n.y*.5+.5)*window.innerHeight}}syncAndRender(e,t){this.elapsed+=t,this.wind.value=this.elapsed,this.waterTex&&(this.waterTex.offset.x=Math.sin(this.elapsed*.9)*.0015,this.waterTex.offset.y=Math.cos(this.elapsed*.7)*.001);for(let d of this.floaters)d.obj.position.y=d.baseY+Math.sin(this.elapsed*1.4+d.phase)*(d.isBoat?.05:.03),d.obj.rotation.z=Math.sin(this.elapsed*.9+d.phase)*(d.isBoat?.045:.03);for(let d of this.fishSwimmers){d.dartTimer>0&&(d.dartTimer=Math.max(0,d.dartTimer-t),d.phase+=t*d.speed*2.4);let u=this.elapsed*d.speed+d.phase,p=d.cx+Math.cos(u)*d.rx,m=d.cz+Math.sin(u)*d.rz,g=-Math.sin(u)*d.rx*d.speed,f=Math.cos(u)*d.rz*d.speed,v=d.dartTimer>0?19:8;d.mesh.position.set(p,-.04+Math.sin(this.elapsed*2.2+d.phase)*.02,m),d.mesh.rotation.y=Math.atan2(g,f)+Math.sin(this.elapsed*v+d.phase)*(d.dartTimer>0?.28:.14)}for(let d of this.surfacePetals)d.mesh.position.x=d.baseX+Math.sin(this.elapsed*d.drift+d.phase)*.55,d.mesh.position.z=d.baseZ+Math.cos(this.elapsed*d.drift*.8+d.phase)*.42,d.mesh.rotation.z=this.elapsed*.35+d.phase;for(let d of this.lanternLights)d.light.intensity=d.base*(.92+Math.sin(this.elapsed*3.6+d.phase)*.1);if(this.atmoPoints){let d=this.atmoPoints.geometry.attributes.position;if(this.isNightMood){for(let u=0;u<d.count;u++){let p=d.getX(u)+Math.sin(this.elapsed*.9+u*1.7)*t*.45,m=.7+(Math.sin(this.elapsed*1.3+u*2.3)*.5+.5)*2.4,g=d.getZ(u)+Math.cos(this.elapsed*.8+u*1.3)*t*.42;d.setXYZ(u,p>13?-13:p<-13?13:p,m,g>8.5?-8.5:g<-8.5?8.5:g)}d.needsUpdate=!0,this.atmoMat.opacity=.48+.42*(Math.sin(this.elapsed*2.6)*.5+.5)}else{if(["\u51AC","\u79CB","\u6625"].includes(this.season)){for(let u=0;u<d.count;u++){let p=d.getY(u)-t*(.52+u%7*.06);d.setY(u,p<.16?5.8:p)}d.needsUpdate=!0}this.atmoPoints.rotation.y+=t*.025,this.atmoPoints.position.y=Math.sin(this.elapsed*.8)*.18}}if(this.frogGroup){this.frogRecoil>0&&(this.frogRecoil=Math.max(0,this.frogRecoil-t*7.8)),this.frogSwapSpin>0&&(this.frogSwapSpin=Math.max(0,this.frogSwapSpin-t*5.6)),this.victoryDanceTimer>0&&(this.victoryDanceTimer=Math.max(0,this.victoryDanceTimer-t));let d=Math.sin(this.frogRecoil*Math.PI)*.3,u=this.victoryDanceTimer>0?Math.abs(Math.sin(this.elapsed*9))*.55:0,p=this.victoryDanceTimer>0?this.elapsed*5:0;this.frogGroup.rotation.y=this.frogAngle+this.frogSwapSpin*Math.PI*2+p,this.frogGroup.position.set(e.turretPos.x-Math.sin(this.frogAngle)*d,u,e.turretPos.z-Math.cos(this.frogAngle)*d);let m=1-Math.sin(this.frogRecoil*Math.PI)*.09;if(this.frogGroup.scale.set(1.22/m,1.22*m,1.22),this.activeMouthMarble&&(this.activeMouthMarble.material=this.marbleMats[e.currentColor%this.marbleMats.length],this.activeMouthMarble.visible=e.status==="playing"),this.mouthTechniqueHalo){let g=e.technique;if(this.mouthTechniqueHalo.visible=e.status==="playing"&&!!g,g){if(g==="wild")this.mouthTechniqueHalo.material.color.setHSL(this.elapsed*.65%1,.82,.72);else{let v=Ga[g];this.mouthTechniqueHalo.material.color.set(v?v.ring:"#fff5da")}this.mouthTechniqueHalo.rotation.z=this.elapsed*4.5;let f=1+Math.sin(this.elapsed*9)*.14;this.mouthTechniqueHalo.scale.set(f,f,1)}}if(this.nextBackMarble){let g=e.technique==="twin"&&e.twinColor!=null?e.twinColor:e.nextColor;this.nextBackMarble.material=this.marbleMats[g%this.marbleMats.length],this.nextBackMarble.visible=e.status==="playing"}}if(this.victoryTrail){let d=this.victoryTrail,u=Math.max(26,d.track.totalLength*.95);if(d.s+=u*t,d.stepAcc+=u*t,d.stepAcc>=3&&d.s<=d.track.totalLength){d.stepAcc=0;let p=d.track.sampleAt(d.s);this.spawnExplosion(p.x,p.z,"#FFE48C",6,1.35,.75)}if(d.s>=d.track.totalLength){let p=d.track.sampleAt(d.track.totalLength);this.spawnExplosion(p.x,p.z,"#FFF0B2",22,3.4,.95),this.victoryTrail=null}}if(this.goalJaw){let d=e.dangerRatio*.28+(e.dangerRatio>.2?Math.sin(this.elapsed*14)*.045*e.dangerRatio:0);this.goalJaw.position.y=.22-d}if(this.goalEyes.length>0){let d=e.dangerRatio>.15?.6+e.dangerRatio*(2.6+Math.sin(this.elapsed*12)*.9):.35;for(let u of this.goalEyes)u.material.emissive&&(u.material.emissive.set(e.dangerRatio>.2?"#FF3A24":"#FFB95A"),u.material.emissiveIntensity=d)}let i=new Int32Array(this.marbleInstanced.length),n=0,s=new Set;for(let d of e.marbles){d.popScale>1&&(d.popScale=Math.max(1,d.popScale-t*3)),d.bump&&Math.abs(d.bump)>.002?d.bump*=Math.pow(.001,t):d.bump=0;let u=Math.max(.05,Math.min(e.track.totalLength,d.s+(d.bump||0))),p=e.track.sampleAt(u),m=d.color%this.marbleInstanced.length,g=i[m];if(g<160){this._tmpPos.set(p.x,it+.12,p.z),this._tmpAxis.set(p.tz,0,-p.tx).normalize(),this._tmpQuat.setFromAxisAngle(this._tmpAxis,d.roll);let f=d.popScale||1;this._tmpScale.set(f,f,f),this._tmpMat4.compose(this._tmpPos,this._tmpQuat,this._tmpScale),this.marbleInstanced[m].setMatrixAt(g,this._tmpMat4),i[m]=g+1,d.frozen&&this.frostInstanced&&n<48&&this.frostInstanced.setMatrixAt(n++,this._tmpMat4)}if(d.powerUp){s.add(d.id);let f=this._getOrCreatePowerUpOverlay(d);if(f.position.set(p.x,it+.12,p.z),f.scale.setScalar(d.popScale||1),f.userData.halo){f.userData.halo.rotation.z=this.elapsed*3.8;let v=1+Math.sin(this.elapsed*7.5)*.1;f.userData.halo.scale.set(v,v,1)}}}for(let d=0;d<this.marbleInstanced.length;d++)this.marbleInstanced[d].count=i[d],this.marbleInstanced[d].instanceMatrix.needsUpdate=!0;this.frostInstanced&&(this.frostInstanced.count=n,this.frostInstanced.instanceMatrix.needsUpdate=!0);for(let[d,u]of this.powerUpOverlays.entries())s.has(d)||(u.traverse(p=>{p.isSprite?(p.material.map.dispose(),p.material.dispose()):p.isMesh&&!p.geometry.userData.shared&&(p.geometry.dispose(),p.material.dispose())}),this.marbleGroup.remove(u),this.powerUpOverlays.delete(d));let a=new Set;for(let d of e.shots){a.add(d.id);let u=this.shotMeshes.get(d.id);u||(u=new Ee(this.marbleGeo,this.marbleMats[d.color%this.marbleMats.length]),u.castShadow=!0,this.marbleGroup.add(u),this.shotMeshes.set(d.id,u)),u.position.set(d.x,it+.16,d.z),u.rotation.x+=t*18,u.rotation.z+=t*11}for(let[d,u]of this.shotMeshes.entries())a.has(d)||(this.marbleGroup.remove(u),this.shotMeshes.delete(d));if(e.coin?(this.coinMesh||(this.coinMesh=this.prototypes.get("gold_coin").clone(!0),this.coinMesh.scale.setScalar(1.22),this.fxGroup.add(this.coinMesh)),this.coinMesh.visible=!0,this.coinMesh.position.set(e.coin.x,.65+Math.sin(this.elapsed*4.5)*.15,e.coin.z),this.coinMesh.rotation.y+=t*3.8):this.coinMesh&&(this.coinMesh.visible=!1),e.feverTimer>0&&!this.titleCameraMode&&(this.feverSparkAcc=(this.feverSparkAcc||0)+t*6.5,this.feverSparkAcc>=1)){this.feverSparkAcc=0;let d=(Math.random()-.5)*18,u=(Math.random()-.5)*11;this.spawnExplosion(d,u,"#FFE488",2,.7,.35)}for(let d=this.particles.length-1;d>=0;d--){let u=this.particles[d];u.life+=t,u.vy-=13.5*t,u.mesh.position.x+=u.vx*t,u.mesh.position.y+=u.vy*t,u.mesh.position.z+=u.vz*t,u.mesh.rotation.x+=t*9,u.mesh.rotation.y+=t*7;let p=Math.max(.001,1-u.life/u.maxLife);u.mesh.scale.set(p*.55,p*1.38,p*.72),u.life>=u.maxLife&&(u.mesh.visible=!1,this.particlePool.push(u.mesh),this.particles.splice(d,1))}for(let d=this.rings.length-1;d>=0;d--){let u=this.rings[d];if(u.life+=t,u.life<0){u.mesh.visible=!1;continue}u.mesh.visible=!0;let p=Math.min(1,u.life/u.maxLife),m=.4+(1-Math.pow(1-p,3))*u.maxScale;u.mesh.scale.set(m,m,1),u.mesh.material.opacity=(1-p)*(u.baseOpacity||.88),u.life>=u.maxLife&&(u.mesh.visible=!1,this.ringPool.push(u.mesh),this.rings.splice(d,1))}for(let d=this.flashes.length-1;d>=0;d--){let u=this.flashes[d];u.life+=t;let p=Math.min(1,u.life/u.maxLife),m=1+p*.55;u.mesh.scale.set(m,m,m),u.mesh.material.opacity=(1-p)*.96,u.life>=u.maxLife&&(u.mesh.visible=!1,this.flashPool.push(u.mesh),this.flashes.splice(d,1))}for(let d=this.fxTimed.length-1;d>=0;d--){let u=this.fxTimed[d];u.life+=t;let p=Math.min(1,u.life/u.maxLife);if(u.kind==="lotus"){let m=.35+(1-Math.pow(1-p,3))*2.55;u.obj.scale.set(m,m*.85,m),u.obj.rotation.y+=t*3.8,u.obj.children.forEach(g=>{g.material.opacity=(1-p)*.82})}else u.kind==="bolt"&&(u.obj.material.opacity=(1-p)*.98);if(u.life>=u.maxLife){this.fxGroup.remove(u.obj);let m=new Set;u.obj.traverse(g=>{g.geometry&&!m.has(g.geometry)&&(g.geometry.dispose(),m.add(g.geometry)),g.material&&!m.has(g.material)&&(g.material.dispose(),m.add(g.material))}),this.fxTimed.splice(d,1)}}let o=this.titleCameraMode?0:1;this.camTransition+=(o-this.camTransition)*Math.min(1,t*4.6);let l=this.elapsed*.16;this._tmpTitlePos.set(Math.sin(l)*16.5,12.2,Math.cos(l)*14.2+2),this._tmpTitleLook.set(0,.4,.2);let c=this._tmpCamPos.copy(this._tmpTitlePos).lerp(this.baseCamPos,this.camTransition),h=this._tmpCamLook.copy(this._tmpTitleLook).lerp(this.baseCamLook,this.camTransition);if(!this.titleCameraMode&&this.introCamTimer>0){this.introCamTimer=Math.max(0,this.introCamTimer-t);let d=1-Math.pow(1-this.introCamTimer/.72,3);c.set(this.baseCamPos.x,this.baseCamPos.y*(1-.18*d),this.baseCamPos.z*(1+.16*d)),this.introCamTimer===0&&this.pond.invalidate()}this.shakeMag>.002?(this.shakeMag*=Math.pow(.015,t),this.camera.position.set(c.x+(Math.random()-.5)*this.shakeMag,c.y+(Math.random()-.5)*this.shakeMag*.6,c.z+(Math.random()-.5)*this.shakeMag)):(this.shakeMag=0,this.camera.position.copy(c)),this.camera.lookAt(h),!this.renderer.shadowMap.autoUpdate&&this.renderer.info.render.frame%4===0&&(this.renderer.shadowMap.needsUpdate=!0),this.pond.update(this),this.renderer.render(this.scene,this.camera)}};var Ad="zuma_courtyard_3d_v3";function Wa(r=0){let e=new Date(Date.now()+r*864e5),t=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${n}`}function Vm(r){let e=yc(`daily-lv-${r}`);return 1+Math.floor(e()*60)}function Wm(r,e){let t=(e-r+Math.PI)%(Math.PI*2)-Math.PI;return t<-Math.PI&&(t+=Math.PI*2),t}var $c=class{constructor(){this.save=this._loadSave(),this.audio=new Oa,this.audio.enabled=this.save.sound,this.canvas=document.getElementById("game-canvas"),this.scene3d=new Va(this.canvas),this.engine=null,this.inHome=!0,this.transitioning=!1,this.raycaster=new Ca,this.ndc=new ne,this.aimPlane=new Bt(new S(0,1,0),-.55),this.planeHit=new S,this.currentAimAngle=0,this.targetAimAngle=0,this.aimDir={x:0,z:1},this.showLaserAlways=!0,this.joy={active:!1,pointerId:null,centerX:0,centerY:0,maxR:44,dx:0,dy:0},this.canvasAim={active:!1,pointerId:null,cancelZone:!1,downOnTurret:!1,downTime:0,downX:0,downY:0},this.hintTimer=null,this.comboTimer=null,this.confettiRAF=null,this.lastDangerPulse=0,this.liveStarsLit=0,this.lastTime=performance.now(),this._cacheDOM(),this.modeButton=document.querySelector("#mode"),this.labels={tap:"\u8F7B\u677E",drag:"\u5355\u6307",stick:"\u6447\u6746"},this.tips={tap:"\u70B9\u73E0\u53D1\u5C04 \xB7 \u70B9\u7A7A\u5730\u53EF\u5FEB\u901F\u6362\u73E0 \xB7 \u70B9\u7389\u86D9\u6362\u7403",drag:"\u62D6\u52A8\u7784\u51C6\uFF0C\u677E\u624B\u53D1\u5C04 \xB7 \u6ED1\u56DE\u7389\u86D9\u53D6\u6D88",stick:"\u5DE6\u624B\u7784\u51C6 \xB7 \u53F3\u624B\u53D1\u5C04"},this.resetInput=()=>{var i;Object.assign(this.joy,{active:!1,pointerId:null,power:0}),Object.assign(this.canvasAim,{active:!1,pointerId:null,cancelZone:!1}),this.targetAimAngle=this.currentAimAngle,document.querySelector("#joystick-knob").style.transform="",document.querySelector("#joystick-base").classList.remove("active"),document.body.dataset.mode=this.save.mode;let t=this.save.difficulty&&this.save.difficulty!=="classic"?`\xB7${((i=ft[this.save.difficulty])==null?void 0:i.label)||""}`:"";this.modeButton.textContent=this.labels[this.save.mode]+t+" \u25BE"},this.resetInput(),window.addEventListener("resize",this.resetInput),document.addEventListener("visibilitychange",()=>{this.resetInput(),this.lastTime=performance.now(),document.hidden?this.audio.stopAmbient():!this.inHome&&this.save.sound&&this.audio.startAmbient()}),this.modeButton.onclick=()=>{let t={zen:"\u8212\u7F13\u60A0\u95F2",classic:"\u6807\u51C6\u8282\u594F",master:"\u75BE\u901F \xB7 1.5\u500D\u5206"},i=`<div class="diff-section-title">\u6E38\u56ED\u96BE\u5EA6</div><div class="diff-row">${Object.entries(ft).map(([a,o])=>`<button data-diff="${a}" class="${this.save.difficulty===a?"active":""}">${o.label}<small>${t[a]}</small></button>`).join("")}</div>`;this.openModal("\u64CD\u4F5C\u4E0E\u96BE\u5EA6",i+'<div class="diff-section-title">\u64CD\u4F5C\u65B9\u5F0F</div>'+Object.entries(this.labels).map(([a,o])=>`<button class="choice ${this.save.mode===a?"active":""}" data-key="${a}">${this.save.mode===a?"\u2713 ":""}${o}\u3000${this.tips[a]}</button>`).join("")+`<div class="diff-section-title">\u6447\u6746\u7075\u654F\u5EA6\u3000<output>${Math.round(this.save.sensitivity*100)}%</output></div><input type="range" min="15" max="160" value="${this.save.sensitivity*100}"><div class="presets"><button>\u8212\u7F13</button><button>\u6807\u51C6</button><button>\u7075\u654F</button></div>`);let n=this.el.modalBody,s=n.querySelector("input");s.oninput=()=>{this.save.sensitivity=s.value/100,n.querySelector("output").value=s.value+"%",this._persist()},n.querySelectorAll(".presets button").forEach((a,o)=>a.onclick=()=>{s.value=[35,65,115][o],s.oninput()}),n.querySelectorAll("[data-diff]").forEach(a=>a.onclick=()=>{this.audio.playButtonClick(),this.save.difficulty=a.dataset.diff,this.engine&&(this.engine.difficulty=this.save.difficulty),this._persist(),this.resetInput(),n.querySelectorAll("[data-diff]").forEach(o=>o.classList.toggle("active",o===a)),this.showHint(`${ft[this.save.difficulty].label}\u6A21\u5F0F\uFF1A${ft[this.save.difficulty].desc}`,2e3)}),n.querySelectorAll(".choice").forEach(a=>a.onclick=()=>{this.save.mode=a.dataset.key,this._persist(),this.resetInput(),this.closeModal(),this.showHint(this.tips[this.save.mode],1800)})};let e=()=>mh(document.getElementById("scroll"));e(),window.addEventListener("resize",()=>{this.inHome&&e()}),this.paint=e,this._bindUI(),this._bindJoystick(),this._bindCanvasControls()}_loadSave(){let e={book:{wins:0,combo:0,gaps:0,coins:0,precision:0,saves:0,cleared:0},daily:{streak:0,lastDate:"",bestByDate:{},totalDays:0},endlessBest:0,endlessBestTime:0,difficulty:"classic",mode:"tap",sensitivity:.65,maxUnlocked:1,currentLevel:1,bestScore:0,stars:{},sound:!0};try{let t=localStorage.getItem(Ad);if(!t)return e;let i=JSON.parse(t);return{...e,...i,book:{...e.book,...i.book||{}},daily:{...e.daily,...i.daily||{}}}}catch{return e}}_persist(){try{localStorage.setItem(Ad,JSON.stringify(this.save))}catch{}}_cacheDOM(){this.el={loader:document.getElementById("loading-screen"),transitionVeil:document.getElementById("scene-transition"),confettiCanvas:document.getElementById("confetti-canvas"),homeScreen:document.getElementById("home-screen"),hudPlay:document.getElementById("hud-play"),homePlayBtn:document.getElementById("btn-home-play"),homePlayLabel:document.getElementById("home-play-label"),homeDailyBtn:document.getElementById("btn-home-daily"),homeBonusBtn:document.getElementById("btn-home-bonus"),homeEndlessBtn:document.getElementById("btn-home-endless"),homeLevelsBtn:document.getElementById("btn-home-levels"),homeGuideBtn:document.getElementById("btn-home-guide"),homeBestScore:document.getElementById("home-best-score"),btnHomeBack:document.getElementById("btn-home-back"),levelBtn:document.getElementById("btn-levels"),progressFill:document.getElementById("progress-fill"),hudStars:Array.from(document.querySelectorAll("#hud-stars .hud-star")),scoreText:document.getElementById("score-text"),comboBadge:document.getElementById("combo-badge"),buffRow:document.getElementById("buff-row"),btnPause:document.getElementById("btn-pause"),btnSound:document.getElementById("btn-sound"),btnRestart:document.getElementById("btn-restart"),btnFire:document.getElementById("btn-fire"),fireOrb:document.getElementById("fire-orb"),btnSwap:document.getElementById("btn-swap"),orbPair:document.querySelector("#btn-swap .orb-pair"),orbCur:document.getElementById("orb-cur"),orbNext:document.getElementById("orb-next"),joyZone:document.getElementById("joystick-zone"),joyBase:document.getElementById("joystick-base"),joyKnob:document.getElementById("joystick-knob"),joyArrow:document.getElementById("joystick-arrow"),hintPill:document.getElementById("hint-pill"),dangerVignette:document.getElementById("danger-vignette"),feverVignette:document.getElementById("fever-vignette"),floatingLayer:document.getElementById("floating-layer"),modalBackdrop:document.getElementById("modal-backdrop"),modalTitle:document.getElementById("modal-title"),modalBody:document.getElementById("modal-body"),modalClose:document.getElementById("modal-close")}}_runTransition(e){this.transitioning||(this.transitioning=!0,this.audio.playTransition(),this.el.transitionVeil.classList.add("active"),setTimeout(()=>{e(),setTimeout(()=>{this.el.transitionVeil.classList.remove("active"),this.transitioning=!1},110)},220))}_bindUI(){document.querySelector("#journal").onclick=()=>{let e=this.save.book,t=this.save.daily,i=Wa(),n=t.bestByDate[i]||0,s=[["\u901A\u5173",e.wins+" \u5C40"],["\u6D88\u9664",e.cleared+" \u9897"],["\u6700\u9AD8\u8FDE\u6D88",e.combo],["\u8FDE\u7EED\u547D\u4E2D\u5E76\u6D88\u9664",e.precision],["\u7A7F\u9699\u547D\u4E2D",e.gaps],["\u9669\u4E2D\u89E3\u56F4",e.saves],["\u6536\u96C6\u94DC\u94B1",e.coins],["\u8FDE\u7EED\u6E38\u56ED",`${t.streak||0} \u5929\uFF08\u4ECA\u65E5 ${n} \u5206\uFF09`],["\u65E0\u5C3D\u96C5\u96C6",`${this.save.endlessBest||0} \u5206\uFF08${Math.floor((this.save.endlessBestTime||0)/60)}\u5206${Math.floor((this.save.endlessBestTime||0)%60)}\u79D2\uFF09`]],o=[["\u521D\u6E38",e.wins>=1,"\u901A\u5173\u4E00\u6B21"],["\u8FDE\u74A7",e.combo>=3,"\u4E09\u8FDE\u6D88"],["\u7A7F\u9699",e.gaps>0,"\u7A7F\u9699\u547D\u4E2D"],["\u5999\u624B",e.precision>=5,"\u8FDE\u7EED\u4E94\u53D1\u6D88\u9664"],["\u6EE1\u56ED",Array.from({length:60},(l,c)=>this.save.stars[c+1]).every(Boolean),"\u516D\u5341\u5173\u5168\u901A"]].map(([l,c,h])=>`<span><b class="${c?"inked":""}">${l}</b>${h}</span>`).join("");this.openModal("\u6E38\u56ED\u5F55",`<div class="seals">${o}</div><div class="ledger">`+s.map(([l,c])=>`<div><span>${l}</span><b>${c}</b></div>`).join("")+"</div>")},window.addEventListener("pagehide",()=>this.checkpoint()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.checkpoint()}),this.el.homePlayBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this._runTransition(()=>this.enterGame(this.save.currentLevel,!0))}),this.el.homeBonusBtn&&this.el.homeBonusBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this.openBonusModal()}),this.el.homeDailyBtn&&this.el.homeDailyBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this._runTransition(()=>this.enterDailyGame())}),this.el.homeEndlessBtn&&this.el.homeEndlessBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this._runTransition(()=>this.enterEndlessGame())}),this.el.btnPause&&this.el.btnPause.addEventListener("click",()=>{this.inHome||!this.engine||this.engine.status!=="playing"||(this.audio.playButtonClick(),this.openPauseModal())}),this.el.homeLevelsBtn.addEventListener("click",()=>{this.audio.playButtonClick(),this.openLevelModal()}),this.el.homeGuideBtn.addEventListener("click",()=>{this.audio.playButtonClick(),this.openGuideModal()}),this.el.btnHomeBack.addEventListener("click",()=>{this.audio.playButtonClick(),this._runTransition(()=>this.enterHome())}),this.el.btnSound.addEventListener("click",()=>{this.save.sound=!this.save.sound,this.audio.enabled=this.save.sound,this._persist(),this._updateSoundIcon(),this.save.sound?(this.audio.playButtonClick(),this.inHome||this.audio.startAmbient()):this.audio.stopAmbient()}),this.el.btnRestart.addEventListener("click",()=>{this.engine&&(this.audio.playButtonClick(),this.engine.dailyDate?this._runTransition(()=>this.startDailyChallenge()):this.engine.endless?this._runTransition(()=>this.startEndlessChallenge()):this._runTransition(()=>this.startLevel(this.engine.cfg.id)))}),this.el.levelBtn.addEventListener("click",()=>{this.audio.playButtonClick(),this.openLevelModal()}),this.el.btnFire.addEventListener("pointerdown",e=>{e.stopPropagation(),e.preventDefault(),this.audio.unlock(),this.el.btnFire.classList.add("pressed"),setTimeout(()=>this.el.btnFire.classList.remove("pressed"),130),this.doFire()}),this.el.btnSwap.addEventListener("pointerdown",e=>{e.stopPropagation(),e.preventDefault(),this.audio.unlock(),this.doSwap()}),this.el.modalClose.addEventListener("click",()=>{this.audio.playButtonClick(),this.closeModal()}),this.el.modalBackdrop.addEventListener("click",e=>{e.target===this.el.modalBackdrop&&this.closeModal()}),window.addEventListener("keydown",e=>{this.inHome||(e.code==="Space"&&(e.preventDefault(),this.doSwap()),e.code==="Enter"&&(e.preventDefault(),this.doFire()))})}_bindJoystick(){let e=this.el.joyZone,t=this.el.joyBase,i=this.el.joyKnob,n=this.el.joyArrow,s=(o,l)=>{let c=o-this.joy.centerX,h=l-this.joy.centerY,d=Math.hypot(c,h),u=this.joy.maxR,p=Math.min(d,u),m=Math.atan2(h,c),g=Math.cos(m)*p,f=Math.sin(m)*p;if(i.style.transform=`translate(${g}px, ${f}px)`,this.joy.power=Math.max(0,(p-10)/Math.max(1,u-10)),d>10){let v=Math.atan2(c,h);this.targetAimAngle=v,n.style.opacity="1",n.style.transform=`rotate(${m*180/Math.PI+90}deg)`}};e.addEventListener("pointerdown",o=>{if(this.inHome||!this.engine||this.engine.status!=="playing")return;o.stopPropagation(),o.preventDefault(),this.audio.unlock();let l=t.getBoundingClientRect();this.joy.active=!0,this.joy.pointerId=o.pointerId,this.joy.centerX=l.left+l.width*.5,this.joy.centerY=l.top+l.height*.5,this.joy.maxR=l.width*.38,t.classList.add("active");try{e.setPointerCapture(o.pointerId)}catch{}s(o.clientX,o.clientY)}),e.addEventListener("pointermove",o=>{!this.joy.active||o.pointerId!==this.joy.pointerId||(o.stopPropagation(),s(o.clientX,o.clientY))});let a=o=>{if(!(!this.joy.active||o.pointerId!==this.joy.pointerId)){this.targetAimAngle=this.currentAimAngle,this.joy.power=0,this.joy.active=!1,this.joy.pointerId=null,t.classList.remove("active"),i.style.transform="translate(0px, 0px)",n.style.opacity="0.35";try{e.releasePointerCapture(o.pointerId)}catch{}}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a)}_projectPointerToXZ(e,t){let i=this.canvas.getBoundingClientRect();return this.ndc.x=(e-i.left)/i.width*2-1,this.ndc.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.scene3d.camera),this.raycaster.ray.intersectPlane(this.aimPlane,this.planeHit)}_aimFromCanvasClient(e,t){if(!this.engine||!this._projectPointerToXZ(e,t))return;let i=this.planeHit.x-this.engine.turretPos.x,n=this.planeHit.z-this.engine.turretPos.z,s=Math.hypot(i,n);if(this.canvasAim.cancelZone=s<1.15,s>.25){let a=Math.atan2(i,n);this.targetAimAngle=a,this.currentAimAngle=a,this.aimDir.x=Math.sin(a),this.aimDir.z=Math.cos(a),this.scene3d.setFrogAim(a)}}_bindCanvasControls(){this.canvas.addEventListener("contextmenu",t=>{t.preventDefault(),this.inHome||this.doSwap()}),this.canvas.addEventListener("pointerdown",t=>{if(!(this.inHome||!this.engine||this.engine.status!=="playing")&&!(this.save.mode==="stick"||this.canvasAim.active)&&!(t.button===2||t.pointerId===this.joy.pointerId)){this.audio.unlock(),this.canvasAim.active=!0,this.canvasAim.pointerId=t.pointerId,this.canvasAim.downTime=performance.now(),this.canvasAim.downX=t.clientX,this.canvasAim.downY=t.clientY,this._aimFromCanvasClient(t.clientX,t.clientY),this.canvasAim.downOnTurret=this.canvasAim.cancelZone;try{this.canvas.setPointerCapture(t.pointerId)}catch{}}}),this.canvas.addEventListener("pointermove",t=>{if(!(this.inHome||!this.engine||this.engine.status!=="playing")&&this.save.mode!=="stick"){if(t.pointerType==="mouse"&&!this.canvasAim.active&&!this.joy.active){this._aimFromCanvasClient(t.clientX,t.clientY);return}this.canvasAim.active&&t.pointerId===this.canvasAim.pointerId&&this._aimFromCanvasClient(t.clientX,t.clientY)}});let e=t=>{var s,a;if(!this.canvasAim.active||t.pointerId!==this.canvasAim.pointerId)return;this.canvasAim.active=!1,this.canvasAim.pointerId=null;try{this.canvas.releasePointerCapture(t.pointerId)}catch{}if(this.inHome||!this.engine||this.engine.status!=="playing")return;this._aimFromCanvasClient(t.clientX,t.clientY);let i=Math.hypot(t.clientX-this.canvasAim.downX,t.clientY-this.canvasAim.downY),n=performance.now()-this.canvasAim.downTime;if(this.canvasAim.downOnTurret&&i<24&&n<360){this.doSwap();return}if(this.canvasAim.cancelZone){this.showHint("\u5DF2\u53D6\u6D88\u53D1\u5C04",900);return}if(this.save.mode==="tap"){let o=this.engine,l=36,c=-1;if(o.marbles.forEach((f,v)=>{if(o.track.isUnderBridge(f.s))return;let _=o.track.sampleAt(f.s),y=this.scene3d.projectToScreen(_.x,.55,_.z),x=Math.hypot(y.x-t.clientX,y.y-t.clientY);x<l&&(l=x,c=v)}),o.coin){let f=this.scene3d.projectToScreen(o.coin.x,.65,o.coin.z);if(Math.hypot(f.x-t.clientX,f.y-t.clientY)<Math.min(24,l)){let v=o.coin.x-o.turretPos.x,_=o.coin.z-o.turretPos.z,y=o.computeAimPreview(v,_);return Math.hypot(y.end.x-o.turretPos.x,y.end.z-o.turretPos.z)+1.2<Math.hypot(v,_)?this.showHint("\u94DC\u94B1\u88AB\u6321\u4F4F\u4E86",900):(this.targetAimAngle=this.currentAimAngle=Math.atan2(v,_),this.aimDir={x:Math.sin(this.currentAimAngle),z:Math.cos(this.currentAimAngle)},this.doFire())}}if(c<0)return this.doFire({discard:!0});let h=o.track.sampleAt(o.predictedS(o.marbles[c])),d=h.x-o.turretPos.x,u=h.z-o.turretPos.z,p=Math.atan2(d,u),m=Math.atan2(.95,Math.hypot(d,u)),g=null;for(let f=0;f<=24;f++){let v=p+m*Math.ceil(f/2)*(f%2?-1:1)/12;if(((s=o.computeAimPreview(Math.sin(v),Math.cos(v)))==null?void 0:s.hitIdx)===c){g=v;break}}if(g===null){let f=(a=o.computeAimPreview(d,u))==null?void 0:a.hitIdx;return f>=0&&(o.marbles[f].popScale=1.35),this.showHint("\u524D\u65B9\u6709\u73E0\u5B50\u6321\u4F4F\u4E86\uFF0C\u8BF7\u6362\u4E00\u4E2A\u76EE\u6807",1200)}this.targetAimAngle=this.currentAimAngle=g,this.aimDir={x:Math.sin(g),z:Math.cos(g)}}this.doFire()};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",()=>{this.canvasAim.active=!1,this.canvasAim.pointerId=null})}doFire(e={}){var i;if(this.inHome||!this.engine||this.engine.status!=="playing")return;let t=this.engine.feverTimer>0||(i=this.engine.cfg)!=null&&i.isBonus?3:2;if(this.engine.shots.length>=t){this._fireBuffer={timer:.16,opts:e};return}this.engine.fire(this.aimDir.x,this.aimDir.z,e)&&(this._fireBuffer=null,this.firstShotGuided=!1,this.scene3d.triggerRecoil(),this._updateOrbIndicators())}doSwap(){this.inHome||!this.engine||this.engine.status!=="playing"||this.engine.swapColors()&&(this.scene3d.triggerSwapSpin(),this.el.orbPair&&(this.el.orbPair.classList.remove("swap-flip"),this.el.orbPair.offsetWidth,this.el.orbPair.classList.add("swap-flip"),clearTimeout(this._swapFlipTimer),this._swapFlipTimer=setTimeout(()=>this.el.orbPair.classList.remove("swap-flip"),280)),this._updateOrbIndicators())}async init(){try{await this.scene3d.preloadAssets();let e=new URLSearchParams(location.search),t=Number(e.get("level")),i=e.get("play")==="1"||t>0;this.engine=new gn(cs(t>0?t:this.save.currentLevel)),this.scene3d.buildLevelScene(this.engine),this._updateSoundIcon(),this._refreshHomeStats(),i?this.enterGame(t>0?t:this.save.currentLevel):this.enterHome(),clearTimeout(timer),this.el.loader.classList.add("fade-out"),setTimeout(()=>this.el.loader.remove(),350),this.lastTime=performance.now(),this._loop()}catch(e){console.error(e),fail("\u5EAD\u9662\u52A0\u8F7D\u5931\u8D25 "+e.message)}}_refreshHomeStats(){var a,o,l;let e=this.save.currentLevel||1;this.el.homePlayLabel.textContent=this.save.resume?`\u7EE7\u7EED\u7B2C ${e} \u5173`:e>1?`\u7B2C ${e} \u5173`:"\u5165\u56ED";let t=Wa(),i=((o=(a=this.save.daily)==null?void 0:a.bestByDate)==null?void 0:o[t])||0,n=((l=this.save.daily)==null?void 0:l.streak)||0,s=[];this.save.bestScore&&s.push(`\u6700\u9AD8\u5206 ${this.save.bestScore}`),n>0&&s.push(`\u5DF2\u8FDE\u7EED\u6E38\u56ED ${n} \u5929`),i>0&&s.push(`\u4ECA\u65E5 ${i}`),this.el.homeBestScore.hidden=s.length===0,this.el.homeBestScore.textContent=s.join(" \xB7 ")}checkpoint(){var e;!this.inHome&&((e=this.engine)==null?void 0:e.status)==="playing"&&!this.engine.dailyDate&&!this.engine.endless&&(this.save.resume=this.engine.snapshot(),this._persist())}finishRound(e){let t=this.engine,i=this.save.book;!t.dailyDate&&!t.endless&&delete this.save.resume,i.wins+=Number(e),i.cleared+=t.clearedCount,i.combo=Math.max(i.combo,t.maxCombo),i.precision=Math.max(i.precision,t.record.precision);for(let n of["gaps","saves","coins"])i[n]+=t.record[n];if(this.save.bestScore=Math.max(this.save.bestScore,t.score),t.endless&&(this.save.endlessBest=Math.max(this.save.endlessBest||0,t.score),this.save.endlessBestTime=Math.max(this.save.endlessBestTime||0,Math.floor(t.elapsedPlay))),t.dailyDate){let n=this.save.daily,s=t.dailyDate;if(n.bestByDate[s]=Math.max(n.bestByDate[s]||0,t.score),n.lastDate!==s){let a=Wa(-1);n.streak=n.lastDate===a?(n.streak||0)+1:1,n.lastDate=s,n.totalDays=(n.totalDays||0)+1}}this._persist()}enterHome(){this.checkpoint(),this.audio.stopAmbient(),this.paint(),this.inHome=!0,clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal(),this.inHome=!0,this.scene3d.setTitleCameraMode(!0),this.scene3d.updateAimPreview(null),this.el.homeScreen.classList.remove("hidden"),this.el.hudPlay.classList.add("hidden"),this.el.dangerVignette.style.opacity="0",this.el.feverVignette&&this.el.feverVignette.classList.remove("active"),this._fireBuffer=null,this._refreshHomeStats()}enterGame(e,t=!1){clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal(),this.inHome=!1,this.el.homeScreen.classList.add("hidden"),this.el.hudPlay.classList.remove("hidden"),this.scene3d.setTitleCameraMode(!1),this.startLevel(e,t),this.save.sound&&this.audio.startAmbient()}enterDailyGame(){clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal(),this.inHome=!1,this.el.homeScreen.classList.add("hidden"),this.el.hudPlay.classList.remove("hidden"),this.scene3d.setTitleCameraMode(!1),this.startDailyChallenge(),this.save.sound&&this.audio.startAmbient()}startDailyChallenge(){var s,a;this.el.modalBody.replaceChildren(),clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal();let e=Wa(),t=Vm(e),i=cs(t);this.engine=new gn(i,yc(`qinglian-daily-${e}`),{difficulty:this.save.difficulty,dailyDate:e}),this.liveStarsLit=0,this.el.feverVignette&&this.el.feverVignette.classList.remove("active"),this._fireBuffer=null,this.savedAt=performance.now(),this.scene3d.buildLevelScene(this.engine),this.currentAimAngle=Math.PI,this.targetAimAngle=Math.PI,this.aimDir={x:Math.sin(this.currentAimAngle),z:Math.cos(this.currentAimAngle)},this.scene3d.setFrogAim(this.currentAimAngle),this.el.levelBtn.textContent=`\u6BCF\u65E5\u96C5\u96C6 \xB7 ${i.name}`,this._updateOrbIndicators(),this._updateHUD(),this.resetInput();let n=((a=(s=this.save.daily)==null?void 0:s.bestByDate)==null?void 0:a[e])||0;this.showHint(`\u6BCF\u65E5\u4E00\u5C40 ${e.slice(5)} \xB7 \u4ECA\u65E5\u6700\u4F73 ${n} \xB7 \u5168\u5458\u540C\u56FE\u540C\u73E0`,3e3)}enterEndlessGame(){clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal(),this.inHome=!1,this.el.homeScreen.classList.add("hidden"),this.el.hudPlay.classList.remove("hidden"),this.scene3d.setTitleCameraMode(!1),this.startEndlessChallenge(),this.save.sound&&this.audio.startAmbient()}startEndlessChallenge(){this.el.modalBody.replaceChildren(),clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal();let e=cs(5);this.engine=new gn(e,Math.random,{difficulty:this.save.difficulty,endless:!0}),this.liveStarsLit=0,this.el.feverVignette&&this.el.feverVignette.classList.remove("active"),this._fireBuffer=null,this.savedAt=performance.now(),this.scene3d.buildLevelScene(this.engine),this.scene3d.applyEndlessSeason(0),this.currentAimAngle=Math.PI,this.targetAimAngle=Math.PI,this.aimDir={x:Math.sin(this.currentAimAngle),z:Math.cos(this.currentAimAngle)},this.scene3d.setFrogAim(this.currentAimAngle),this.el.levelBtn.textContent="\u65E0\u5C3D\u96C5\u96C6 \xB7 \u6625",this._updateOrbIndicators(),this._updateHUD(),this.resetInput(),this.showHint(`\u65E0\u5C3D\u96C5\u96C6 \xB7 \u6BCF\u5206\u949F\u56DB\u65F6\u8F6E\u8F6C \xB7 \u7EAA\u5F55 ${this.save.endlessBest||0}`,2800)}startLevel(e,t=!1){this.el.modalBody.replaceChildren(),clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal();let i=cs(e);t||delete this.save.resume,this.save.currentLevel=i.id,this._persist(),this.engine=new gn(i,Math.random,{difficulty:this.save.difficulty});let n=t&&this.engine.restore(this.save.resume);this.liveStarsLit=this.engine.getLiveStars(),this.firstShotGuided=!this.save.hasPlayed&&i.id===1&&!n,this.savedAt=performance.now(),this.scene3d.buildLevelScene(this.engine),this.currentAimAngle=Math.PI,this.targetAimAngle=Math.PI,this.aimDir={x:Math.sin(this.currentAimAngle),z:Math.cos(this.currentAimAngle)},this.scene3d.setFrogAim(this.currentAimAngle),this.el.levelBtn.textContent=i.isBonus?`\u7B2C ${i.id} \u5173 \xB7 ${i.bonusShortTag}`:`\u7B2C ${i.id} \u5173 \xB7 ${i.name}`,this.el.feverVignette&&this.el.feverVignette.classList.remove("active"),this._fireBuffer=null,this._updateOrbIndicators(),this._updateHUD(),this.resetInput();let s=hs.find(a=>a[2]===i.id);i.isBonus?this.showHint(`${i.bonusTag} \xB7 ${i.subtitle}`,3200):n||s||!this.save.hasPlayed?this.showHint(n?"\u63A5\u7740\u4E0A\u5C40\u73A9":s?s[1]+"\u73E0 \xB7 "+s[3]:this.tips[this.save.mode],2600):this.el.hintPill.classList.remove("visible"),this.save.hasPlayed=!0}_loop(){var i;requestAnimationFrame(()=>this._loop());let e=performance.now(),t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.engine){if(!this.inHome&&!document.hidden&&this.el.modalBackdrop.classList.contains("hidden")&&!this.transitioning){let n=this.engine.feverTimer>0||(i=this.engine.cfg)!=null&&i.isBonus?3:2;if(this.el.btnFire.disabled=this.engine.shots.length>=n,this._fireBuffer){if(this._fireBuffer.timer-=t,this._fireBuffer.timer<=0)this._fireBuffer=null;else if(this.engine.shots.length<n){let o=this._fireBuffer.opts;this._fireBuffer=null,this.doFire(o)}}let s=Wm(this.currentAimAngle,this.targetAimAngle);this.currentAimAngle+=Math.sign(s)*Math.min(Math.abs(s),t*this.save.sensitivity*(this.joy.power||0)**1.6*12),this.aimDir.x=Math.sin(this.currentAimAngle),this.aimDir.z=Math.cos(this.currentAimAngle),this.scene3d.setFrogAim(this.currentAimAngle),this.engine.step(t),this.engine.dangerRatio>.45&&e-this.lastDangerPulse>900&&(this.lastDangerPulse=e,this.audio.playDangerPulse()),e-this.savedAt>3e3&&(this.checkpoint(),this.savedAt=e),this._processEvents(this.engine.drainEvents());let a=(this.save.mode!=="tap"||this.canvasAim.active||this.firstShotGuided)&&this.engine.status==="playing"&&!this.canvasAim.cancelZone;if(this.firstShotGuided&&this.engine.marbles.length>=6){let o=this.engine.marbles.find(l=>l.color===this.engine.currentColor);if(o){let l=this.engine.track.sampleAt(o.s),c=Math.atan2(l.x-this.engine.turretPos.x,l.z-this.engine.turretPos.z);this.currentAimAngle=this.targetAimAngle=c,this.aimDir.x=Math.sin(c),this.aimDir.z=Math.cos(c),this.scene3d.setFrogAim(c)}}a?this.scene3d.updateAimPreview(this.engine.computeAimPreview(this.aimDir.x,this.aimDir.z)):this.scene3d.updateAimPreview(null),this._updateHUD()}this.inHome||this.scene3d.syncAndRender(this.engine,t)}}_flashCombo(e){e<2||(this.el.comboBadge.textContent=`\u8FDE\u6D88 \xD7${e}`,this.el.comboBadge.classList.remove("hidden","pop"),this.el.comboBadge.offsetWidth,this.el.comboBadge.classList.add("pop"),clearTimeout(this.comboTimer),this.comboTimer=setTimeout(()=>this.el.comboBadge.classList.add("hidden"),1600))}_processEvents(e){for(let t of e)if(t.type==="FIRE")this.audio.playShoot();else if(t.type==="SWAP")this.audio.playSwap(),this._updateOrbIndicators();else if(t.type==="INSERT"){this.audio.playInsertClack();let i=xt[t.color%xt.length].glow;this.scene3d.spawnExplosion(t.x,t.z,i,6,.85)}else if(t.type==="CLEAR"){this.audio.playClear(t.combo,t.count);let i=xt[t.color%xt.length].glow;for(let s of t.marbles)this.scene3d.spawnClearFlash(s.x,s.z,i),this.scene3d.spawnExplosion(s.x,s.z,i,8,1.55);this.scene3d.triggerShake(t.combo>=2?.36:t.count>=4?.25:.15),this._flashCombo(t.combo),t.combo>=2&&this.scene3d.spawnExplosion(t.x,t.z,"#fff0c1",Math.min(18,t.combo*4),Math.min(4,t.combo));let n=t.combo>1?`\u8FDE\u6D88 \xD7${t.combo}  +${t.points}`:`+${t.points}`;this.spawnFloat(t.x,1.15,t.z,n,i,t.combo>1),this._updateOrbIndicators()}else if(t.type==="PULL_START")this.audio.playPullStart();else if(t.type==="PULL_SLAM"){this.audio.playPullSlam(),this.scene3d.triggerShake(.28);let i=xt[t.color%xt.length].glow;this.scene3d.spawnExplosion(t.x,t.z,i,10,1.3)}else if(t.type==="PRECISION")this.spawnFloat(t.x,2.1,t.z,t.label+(t.points?"  +"+t.points:""),"#fff1c8",!0);else if(t.type==="WAVE"){let i=t.kind==="thunder"?"#92C7FF":"#F6DB8B";this.scene3d.triggerShake(t.kind==="lotus"?.44:.36),t.kind==="thunder"?this.scene3d.spawnLightningChain(t.x,t.z,t.removed):t.kind==="lotus"&&this.scene3d.spawnLotusBloomFX(t.x,t.z),this.scene3d.spawnExplosion(t.x,t.z,i,18,t.kind==="lotus"?4.4:3.6);for(let n of t.removed)this.scene3d.spawnClearFlash(n.x,n.z,i),this.scene3d.spawnExplosion(n.x,n.z,i,5,1.1);this._updateOrbIndicators()}else if(t.type==="POWERUP")this._updateOrbIndicators(),this.audio.playPowerUp(t.kind),this.spawnFloat(t.x,1.3,t.z,t.label,"#FFF0A6",!0);else if(t.type==="BOMB_BLAST"){this.audio.playBomb(t.depth||0),this.scene3d.triggerShake(Math.min(.75,.56+(t.depth||0)*.08)),this.scene3d.spawnExplosion(t.x,t.z,"#FF7A2F",24,3.5);for(let i of t.marbles)this.scene3d.spawnExplosion(i.x,i.z,"#FFAE42",6,1.4);this.spawnFloat(t.x,1.4,t.z,`${t.label||"\u7206\u88C2\u706B\u73E0"}  +${t.points}`,"#FFB347",!0),this._updateOrbIndicators()}else if(t.type==="CHAIN_DETONATE")this.scene3d.spawnChainArc(t.fromX,t.fromZ,t.toX,t.toZ,t.kind);else if(t.type==="FEVER_START")this.audio.playFeverStart(),this.el.feverVignette&&this.el.feverVignette.classList.add("active"),this.scene3d.spawnExplosion(0,0,"#FFE488",20,3.6,.9),this.showHint("\u76DB\u666F\u72C2\u6B22 \xB7 \u4E09\u53D1\u8FDE\u5C04 \xB7 \u79EF\u5206 1.25 \u500D \xB7 \u7409\u7483\u73E0\u9891\u51FA\uFF01",2600);else if(t.type==="FEVER_END")this.el.feverVignette&&this.el.feverVignette.classList.remove("active");else if(t.type==="COIN_HIT")this.audio.playCoin(),this.scene3d.spawnExplosion(t.x,t.z,"#FFE066",18,2.2),this.spawnFloat(t.x,1.3,t.z,t.coinRain?`\u94DC\u94B1\u96E8\u5012\u6D41 +${t.points}`:`\u60AC\u8D4F\u94DC\u94B1 +${t.points}`,"#FFE066",!0);else if(t.type==="SPLASH")this.audio.playSplash(),this.scene3d.triggerSplash(t.x,t.z);else if(t.type==="ICE_BREAK")this.audio.playIceBreak(),this.scene3d.triggerShake(.2),this.scene3d.spawnExplosion(t.x,t.z,"#B8EEFF",12,1.5),this.spawnFloat(t.x,1.25,t.z,`\u7834\u51B0 +${t.points}`,"#C8F2FF",!1);else if(t.type==="BANK_BOUNCE")this.audio.playBankBounce(),this.scene3d.spawnExplosion(t.x,t.z,"#F5DF98",5,.9);else if(t.type==="SEASON_SHIFT"){let i=["\u6625","\u590F","\u79CB","\u51AC","\u591C"];this.scene3d.applyEndlessSeason(t.phase),this.el.levelBtn.textContent=`\u65E0\u5C3D\u96C5\u96C6 \xB7 ${i[t.phase%5]}`,this.showHint(`\u65F6\u5E8F\u6D41\u8F6C \xB7 \u5165${i[t.phase%5]}\u666F`,2e3)}else if(t.type==="WIN"){this.finishRound(!0),this.audio.playWin(),this.scene3d.triggerVictoryCelebration(this.engine),this.resetInput();let i=t.stars||3;this.save.stars[this.engine.cfg.id]=Math.max(this.save.stars[this.engine.cfg.id]||0,i),this.save.maxUnlocked=Math.max(this.save.maxUnlocked,this.engine.cfg.id+1),this.save.bestScore=Math.max(this.save.bestScore,t.score),this._persist(),this.resultTimer=setTimeout(()=>this.openResultModal(!0,i),780)}else t.type==="LOSE"&&(this.finishRound(!1),this.audio.playLose(),this.scene3d.triggerShake(.5),this.resultTimer=setTimeout(()=>this.openResultModal(!1,0),480))}_updateOrbIndicators(){if(!this.engine)return;let e=xt[this.engine.currentColor%xt.length],t=xt[(this.engine.technique==="twin"?this.engine.twinColor:this.engine.nextColor)%xt.length],i=`radial-gradient(circle at 32% 30%, ${e.swirl}, ${e.hex} 58%, ${e.accent})`,n=`radial-gradient(circle at 32% 30%, ${t.swirl}, ${t.hex} 58%, ${t.accent})`;this.el.orbCur.style.background=i,this.el.orbNext.style.background=n,this.el.fireOrb.style.background=i}_updateHUD(){var a;if(!this.engine)return;let e=Math.round(this.engine.getProgressRatio()*100);this.el.progressFill.style.width=`${e}%`,this.el.scoreText.textContent=String(this.engine.score);let t=this.engine.getLiveStars();t>this.liveStarsLit&&this.engine.status==="playing"&&(this.audio.playStarPop(t-1),this.liveStarsLit=t),this.el.hudStars&&this.el.hudStars.forEach((o,l)=>o.classList.toggle("lit",l<t)),this.el.dangerVignette.style.opacity=this.engine.dangerRatio>.15?String(Math.min(.85,this.engine.dangerRatio*.85)):"0";let i=[];this.engine.feverTimer>0&&i.push(`\u76DB\u666F\u72C2\u6B22 ${Math.ceil(this.engine.feverTimer)}s`);let n=hs.find(o=>o[0]===this.engine.technique);n&&i.push(n[1]+"\u73E0"),this.engine.slowTimer>0&&i.push(`\u51B0\u7F13 ${Math.ceil(this.engine.slowTimer)}s`),this.engine.reverseTimer>0&&i.push(`\u5012\u6D41 ${Math.ceil(this.engine.reverseTimer)}s`),this.engine.laserTimer>0&&i.push(((a=this.engine.cfg)==null?void 0:a.bonusType)==="coinrain"||this.engine.laserTimer>90?"\u5168\u7A0B\u6FC0\u5149":`\u6FC0\u5149 ${Math.ceil(this.engine.laserTimer)}s`);let s=i.map(o=>`<span class="buff-chip">${o}</span>`).join("");this.el.buffRow.innerHTML!==s&&(this.el.buffRow.innerHTML=s)}_updateSoundIcon(){this.el.btnSound.innerHTML=this.save.sound?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'}showHint(e,t=2600){this.el.hintPill.textContent=e,this.el.hintPill.classList.add("visible"),clearTimeout(this.hintTimer),t>0&&(this.hintTimer=setTimeout(()=>this.el.hintPill.classList.remove("visible"),t))}spawnFloat(e,t,i,n,s,a=!1){let o=this.scene3d.projectToScreen(e,t,i),l=document.createElement("div");l.className=`float-pop ${a?"big":""}`,l.textContent=n,l.style.left=`${o.x}px`,l.style.top=`${o.y}px`,l.style.color=s||"#FFF",this.el.floatingLayer.appendChild(l),setTimeout(()=>l.remove(),950)}_startConfetti(){clearTimeout(this.resultTimer),this._stopConfetti();let e=this.el.confettiCanvas;e.width=window.innerWidth,e.height=window.innerHeight,e.classList.remove("hidden");let t=e.getContext("2d"),i=["#F4D27A","#FF5E52","#3DF28B","#54AEFF","#FFB8D2","#FFF8E0"],n=Array.from({length:85},()=>({x:Math.random()*e.width,y:-20-Math.random()*e.height*.4,vx:(Math.random()-.5)*3.5,vy:2.2+Math.random()*4.2,w:6+Math.random()*7,h:4+Math.random()*5,rot:Math.random()*Math.PI*2,vr:(Math.random()-.5)*.22,col:i[Math.floor(Math.random()*i.length)]})),s=()=>{t.clearRect(0,0,e.width,e.height);let a=!1;for(let o of n)o.x+=o.vx,o.y+=o.vy,o.rot+=o.vr,o.y<e.height+24&&(a=!0),t.save(),t.translate(o.x,o.y),t.rotate(o.rot),t.fillStyle=o.col,t.fillRect(-o.w/2,-o.h/2,o.w,o.h),t.restore();a?this.confettiRAF=requestAnimationFrame(s):this._stopConfetti()};this.confettiRAF=requestAnimationFrame(s)}_stopConfetti(){this.confettiRAF&&(cancelAnimationFrame(this.confettiRAF),this.confettiRAF=null),this.el.confettiCanvas.classList.add("hidden")}openModal(e,t){this.resetInput(),this.el.modalBody.parentElement.scrollTop=0,this.el.modalTitle.textContent=e,this.el.modalBody.innerHTML=t,this.el.modalBackdrop.classList.remove("hidden")}closeModal(){if(this.lastTime=performance.now(),!this.inHome&&this.engine&&this.engine.status!=="playing"&&this.el.modalBody.querySelector("#res-next,#res-retry")){this.inHome=!0,this.enterHome();return}this.el.modalBackdrop.classList.add("hidden")}openBonusModal(){let e=n=>md.find(s=>Fa[s]===n)||3,t={mirror:["\u8FDE","\u7CD6\u846B\u82A6\u9635","\u5BF9\u79F0\u5939\u5FC3 \xB7 \u4E00\u53D1\u78C1\u5438\u8FDE\u6D88"],tricolor:["\u4E09","\u4E09\u8272\u72C2\u6F6E","\u4E09\u8272\u7389\u73E0 \xB7 \u7409\u7483\u767E\u642D\u9891\u51FA"],fireworks:["\u7130","\u70DF\u706B\u6B89\u7206","\u6EE1\u8F68\u706B\u73E0 \xB7 \u94FE\u5F0F\u8FDE\u73AF\u5F15\u7206"],coinrain:["\u94B1","\u6EE1\u5EAD\u94DC\u94B1","\u7A7F\u4E91\u957F\u7EBF \xB7 \u94DC\u94B1\u96E8\u89E6\u5012\u6D41"]},i=Object.values(_c).map(n=>{let s=e(n.id),[a,o,l]=t[n.id]||["\u798F",n.shortTag,n.desc];return`<button class="bonus-row" data-bonus-lv="${s}"><i class="bonus-seal">${a}</i><div class="bonus-info"><b>${o}</b><span>${l}</span></div><span class="bonus-count">${n.marbles}\u73E0 \u203A</span></button>`}).join("");this.openModal("\u96C5\u96C6\u798F\u5173",`<div class="bonus-ledger">${i}</div>`),this.el.modalBody.querySelectorAll("[data-bonus-lv]").forEach(n=>{n.onclick=()=>{this.audio.playButtonClick();let s=Number(n.dataset.bonusLv);this._runTransition(()=>this.enterGame(s))}})}openLevelModal(e=Math.floor((this.save.currentLevel-1)/6)%ls.length){let t=ls.length,i=0,n=0,s=Array.from({length:6},(a,o)=>{let l=cs(e*6+o+1),c=this.save.stars[l.id]||0;c>0&&(i++,n+=c);let h=l.isBonus?`<i class="bonus-chop" title="${l.bonusShortTag}">\u798F</i>`:"";return`<button data-lv="${l.id}"><span>${String(l.id).padStart(2,"0")}</span>${l.name}${h}<small>${c?"\u2605".repeat(c):l.id===this.save.currentLevel?"\u5728\u6E38":""}</small></button>`}).join("");this.openModal("\u5EAD\u9662\u9009\u5173 \xB7 \u516D\u5341\u5173",`<div class="chapter"><button aria-label="\u4E0A\u4E00\u7AE0">\u2039</button><div class="chapter-center"><span>${ls[e]}</span><small class="chapter-meta">\u7B2C ${e+1}/${t} \u7AE0 \xB7 ${i}/6 \u5173 \xB7 ${n}/18\u2605</small></div><button aria-label="\u4E0B\u4E00\u7AE0">\u203A</button></div><div class="ledger">${s}</div>`),this.el.modalBody.querySelectorAll(".chapter button").forEach((a,o)=>a.onclick=()=>this.openLevelModal((e+(o?1:t-1))%t)),this.el.modalBody.querySelectorAll("[data-lv]").forEach(a=>a.onclick=()=>{var l;this.audio.playButtonClick();let o=Number(a.dataset.lv);if(o===this.save.currentLevel&&((l=this.engine)==null?void 0:l.status)==="playing"){if(!this.inHome){this.closeModal();return}this._runTransition(()=>this.enterGame(o,!0));return}this._runTransition(()=>this.enterGame(o))})}openGuideModal(){let e=[["\u7206","\u7206\u88C2","\u70B8\u5F00\u5468\u56F4\u7684\u73E0\u5B50"],["\u51B0","\u5BD2\u51B0","\u73E0\u94FE\u6682\u65F6\u51CF\u901F"],["\u56DE","\u56DE\u6D41","\u73E0\u94FE\u5411\u540E\u9000"],["\u7784","\u957F\u7EBF","\u5EF6\u957F\u7784\u51C6\u7EBF"],...hs.map(([t,i,n,s])=>[{wild:"\u5F69",lotus:"\u83B2",thunder:"\u96F7",pierce:"\u7A7F",twin:"\u53CC"}[t],i,s+"\uFF08\u7B2C "+n+" \u5173\u8D77\uFF09"])];this.openModal("\u73A9\u6CD5",`<p class="rules">\u4E09\u9897\u540C\u8272\u76F8\u8FDE\u5373\u53EF\u6D88\u9664\u3002\u70B9\u7389\u86D9\u6362\u7403\uFF0C\u70B9\u6A21\u5F0F\u540D\u53EF\u5207\u6362\u64CD\u4F5C\u3002\u7A7F\u8FC7\u73E0\u94FE\u7F3A\u53E3\u547D\u4E2D\u540E\u6392\u5F97 200 \u5206\u3002\u8FDE\u7EED\u51FA\u624B\u6D88\u9664\uFF0C\u6BCF\u6B21\u591A\u5F97 50 \u5206\uFF0C\u6700\u591A\u52A0 250 \u5206\u3002</p>
    <p class="rules">\u6D88\u6389\u5E26\u5B57\u7684\u73E0\u5B50\u5C31\u80FD\u4F7F\u7528\u5B83\u7684\u80FD\u529B\u3002</p>
    <dl class="guide">${e.map(([t,i,n])=>`<dt>${t}\u3000${i}</dt><dd>${n}</dd>`).join("")}</dl>`)}openPauseModal(){let e=this.engine.endless?"\u65E0\u5C3D\u96C5\u96C6":this.engine.dailyDate?`\u6BCF\u65E5\u4E00\u5C40 \xB7 ${this.engine.dailyDate.slice(5)}`:`\u7B2C ${this.engine.cfg.id} \u5173 \xB7 ${this.engine.cfg.name}`;this.openModal("\u6682\u6B47\u54C1\u8317",`
      <div class="res-box">
        <div class="res-title">${e}</div>
        <p class="res-note">\u5F53\u524D\u5F97\u5206 ${this.engine.score} \xB7 \u6700\u9AD8\u8FDE\u6D88 \xD7${Math.max(1,this.engine.maxCombo)}</p>
        <div class="modal-actions">
          <button class="btn-secondary" id="pause-home">\u8FD4\u56DE\u9996\u9875</button>
          <button class="btn-primary" id="pause-resume">\u7EE7\u7EED\u6E38\u56ED</button>
        </div>
      </div>
    `),this.el.modalBody.querySelector("#pause-resume").onclick=()=>{this.audio.playButtonClick(),this.closeModal()},this.el.modalBody.querySelector("#pause-home").onclick=()=>{this.audio.playButtonClick(),this._runTransition(()=>this.enterHome())}}openPosterModal(e){var o,l;let t=this.engine.cfg,i=!!this.engine.dailyDate,n=!!this.engine.endless,s=((o=ft[this.engine.difficulty])==null?void 0:o.label)||"\u7ECF\u5178",a=gh({title:n?`\u65E0\u5C3D\u96C5\u96C6 \xB7 ${Math.floor(this.engine.elapsedPlay/60)}\u5206${Math.floor(this.engine.elapsedPlay%60)}\u79D2`:i?`${this.engine.dailyDate.replace(/-/g,".")} \xB7 ${t.name}`:`\u7B2C ${t.id} \u5173 \xB7 ${t.name}`,subtitle:n?"\u65E0\u5C3D\u96C5\u96C6 \xB7 \u56DB\u65F6\u8F6E\u8F6C":i?"\u6BCF\u65E5\u4E00\u5C40 \xB7 \u8282\u6C14\u96C5\u96C6":"\u6C5F\u5357\u5EAD\u9662 \xB7 \u56DB\u65F6\u96C5\u96C6",score:this.engine.score,stars:e,maxCombo:Math.max(1,this.engine.maxCombo),bestScore:n?this.save.endlessBest||this.engine.score:this.save.bestScore,difficultyLabel:s,dailyStreak:((l=this.save.daily)==null?void 0:l.streak)||0,isDaily:i});this.openModal("\u96C5\u96C6\u6C34\u58A8\u6218\u62A5",`
      <div class="poster-wrap">
        <img class="poster-preview" src="${a}" alt="\u9752\u83B2\u7389\u73E0\u6218\u62A5\u56FE" />
        <p class="poster-tip">\u624B\u673A\u7AEF\u957F\u6309\u4E0A\u65B9\u56FE\u7247\u5373\u53EF\u4FDD\u5B58\u6216\u8F6C\u53D1\u7ED9\u5BB6\u4EBA\u670B\u53CB</p>
        <div class="modal-actions">
          <button class="btn-secondary" id="poster-back">\u8FD4\u56DE\u7ED3\u7B97</button>
          <button class="btn-primary" id="poster-save">\u4FDD\u5B58\u6218\u62A5\u56FE</button>
        </div>
      </div>
    `),this.el.modalBody.querySelector("#poster-back").onclick=()=>{this.audio.playButtonClick(),this.openResultModal(this.engine.status==="won",e)},this.el.modalBody.querySelector("#poster-save").onclick=()=>{this.audio.playButtonClick();let c=document.createElement("a");c.href=a,c.download=`qinglian-zuma-${i?this.engine.dailyDate:"lv"+t.id}.png`,c.click()}}openResultModal(e,t=3){var o,l,c;let i=this.engine.cfg,n=!!this.engine.dailyDate,s=n?((l=(o=this.save.daily)==null?void 0:o.bestByDate)==null?void 0:l[this.engine.dailyDate])||this.engine.score:0,a=((c=this.save.daily)==null?void 0:c.streak)||0;if(e){let h=this.engine.score;this.openModal(n?"\u4ECA\u65E5\u96C5\u96C6 \xB7 \u901A\u5173":"\u83B2\u5F00\u6EE1\u5EAD \xB7 \u901A\u5173",`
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
      `),this.el.modalBody.querySelectorAll(".vic-star").forEach((g,f)=>{f<t&&setTimeout(()=>{g.classList.add("lit"),this.audio.playStarPop(f)},220+f*240)});let u=this.el.modalBody.querySelector("#vic-score-roll"),p=performance.now(),m=g=>{let f=Math.min(1,(g-p)/760),v=1-Math.pow(1-f,3);u.textContent=String(Math.round(h*v)),f<1&&requestAnimationFrame(m)};requestAnimationFrame(m),this.el.modalBody.querySelector("#res-next").addEventListener("click",()=>{this.audio.playButtonClick(),n?this._runTransition(()=>this.enterHome()):this._runTransition(()=>this.startLevel(i.id+1))}),this.el.modalBody.querySelector("#res-levels").addEventListener("click",()=>{this.audio.playButtonClick(),n?this._runTransition(()=>this.startDailyChallenge()):this.openLevelModal()}),this.el.modalBody.querySelector("#res-poster").addEventListener("click",()=>{this.audio.playButtonClick(),this.openPosterModal(t)})}else{this.openModal(n?"\u4ECA\u65E5\u96C5\u96C6\u5C0F\u8BB0":"\u672C\u5C40\u5C0F\u8BB0",`
        <div class="res-box">
          <div class="res-title">\u672C\u5C40\u5F97\u5206\u3000${this.engine.score}</div>
          <p class="res-note">${n?`\u4ECA\u65E5\u6700\u4F73 ${s} \xB7 \u5DF2\u8FDE\u7EED\u6E38\u56ED ${a} \u5929`:this.tips[this.save.mode]}</p>
          <div class="modal-actions">
            <button class="btn-secondary" id="res-home">\u8FD4\u56DE\u9996\u9875</button>
            <button class="btn-primary" id="res-retry">\u518D\u6765\u4E00\u5C40</button>
          </div>
          ${this.engine.score>0?'<div class="res-poster-row"><button class="btn-poster" id="res-poster">\u6C34\u58A8\u6218\u62A5</button></div>':""}
        </div>
      `),this.el.modalBody.querySelector("#res-retry").addEventListener("click",()=>{this.audio.playButtonClick(),n?this._runTransition(()=>this.startDailyChallenge()):this.engine.endless?this._runTransition(()=>this.startEndlessChallenge()):this._runTransition(()=>this.startLevel(i.id))}),this.el.modalBody.querySelector("#res-home").addEventListener("click",()=>{this.audio.playButtonClick(),this._runTransition(()=>this.enterHome())});let h=this.el.modalBody.querySelector("#res-poster");h&&h.addEventListener("click",()=>{this.audio.playButtonClick(),this.openPosterModal(this.engine.getLiveStars())})}}};"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});try{stage("\u6B63\u5728\u521D\u59CB\u5316\u56FE\u5F62");let r=new $c;window.__ZUMA_3D__=r,r.init()}catch(r){console.error(r),fail("\u56FE\u5F62\u521D\u59CB\u5316\u5931\u8D25")}})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
