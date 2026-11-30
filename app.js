const $=id=>document.getElementById(id),R=Math.PI/180;
const sin=d=>Math.sin(d*R),cos=d=>Math.cos(d*R),fx=(a,m)=>((a%m)+m)%m;
const M={MWL:[18,17],UOIF:[12,12],EGY:[19.5,17.5],ISNA:[15,15],KAR:[18,18],UMM:[18.5,"m90"]};
const K={lat:21.422487,lng:39.826206};
/* [latitude, longitude, français, anglais, arabe] */
const CITIES=[[48.8566,2.3522,"Paris","Paris","باريس"],[45.764,4.8357,"Lyon","Lyon","ليون"],[43.2965,5.3698,"Marseille","Marseille","مرسيليا"],[43.6047,1.4442,"Toulouse","Toulouse","تولوز"],[50.6292,3.0573,"Lille","Lille","ليل"],[44.8378,-0.5792,"Bordeaux","Bordeaux","بوردو"],[47.2184,-1.5536,"Nantes","Nantes","نانت"],[48.5734,7.7521,"Strasbourg","Strasbourg","ستراسبورغ"],[50.8503,4.3517,"Bruxelles","Brussels","بروكسل"],[46.2044,6.1432,"Genève","Geneva","جنيف"],[51.5072,-0.1276,"Londres","London","لندن"],[45.5019,-73.5674,"Montréal","Montreal","مونتريال"],[36.7538,3.0588,"Alger","Algiers","الجزائر"],[33.5731,-7.5898,"Casablanca","Casablanca","الدار البيضاء"],[36.8065,10.1815,"Tunis","Tunis","تونس"],[14.7167,-17.4677,"Dakar","Dakar","داكار"],[30.0444,31.2357,"Le Caire","Cairo","القاهرة"],[41.0082,28.9784,"Istanbul","Istanbul","إسطنبول"],[25.2048,55.2708,"Dubaï","Dubai","دبي"],[21.3891,39.8579,"La Mecque","Mecca","مكة المكرمة"],[24.4686,39.6142,"Médine","Medina","المدينة المنورة"]];
function autoMethod(){const z=Intl.DateTimeFormat().resolvedOptions().timeZone||"";
  if(/^Europe\/(Paris|Brussels|Luxembourg|Monaco)/.test(z))return"UOIF";if(/Cairo/.test(z))return"EGY";
  if(/Karachi|Kolkata|Dhaka/.test(z))return"KAR";if(/Riyadh|Mecca|Kuwait|Qatar|Dubai|Bahrain|Muscat/.test(z))return"UMM";
  if(/^America\//.test(z))return"ISNA";return"MWL"}
let S={lat:null,lng:null,acc:null,meth:null,asr:1,lang:null,size:1,src:"gps",city:null,done:false};
try{Object.assign(S,JSON.parse(localStorage.getItem("qamar2")||"{}"))}catch(e){}
if(!M[S.meth])S.meth=autoMethod();
if(S.lat!=null)S.done=true;
const browserLang=(navigator.language||"fr").slice(0,2);
if(!LANGS[S.lang])S.lang=LANGS[browserLang]?browserLang:"en";
const save=()=>{try{localStorage.setItem("qamar2",JSON.stringify(S))}catch(e){}};
const L=()=>LANGS[S.lang];
const native=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());

/* ---- Prières ---- */
function sun(D){const g=fx(357.529+0.98560028*D,360),q=fx(280.459+0.98564736*D,360),
  L=fx(q+1.915*sin(g)+0.020*sin(2*g),360),e=23.439-0.00000036*D,
  RA=fx(Math.atan2(cos(e)*sin(L),cos(L))/R,360)/15;let eq=q/15-RA;eq-=24*Math.round(eq/24);
  return{d:Math.asin(sin(e)*sin(L))/R,eq}}
const T=(a,dc,lat)=>{const x=(-sin(a)-sin(dc)*sin(lat))/(cos(dc)*cos(lat));return Math.abs(x)>1?NaN:Math.acos(x)/R/15};
function compute(dt){
  const base=Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate()),D=base/864e5+2440587.5+0.5-2451545;
  const {d,eq}=sun(D),{lat,lng}=S,[fa,ia]=M[S.meth],noon=12-lng/15-eq,tr=T(0.833,d,lat);
  const sr=noon-tr,ss=noon+tr,night=24-(ss-sr);let fj=noon-T(fa,d,lat),is=ia==="m90"?ss+1.5:noon+T(ia,d,lat);
  if(isNaN(fj))fj=(isNaN(sr)?noon-6:sr)-(isNaN(night)?2:night/7);
  if(isNaN(is))is=(isNaN(ss)?noon+6:ss)+(isNaN(night)?2:night/7);
  const A=-Math.atan(1/(S.asr+Math.tan(Math.abs(lat-d)*R)))/R,as=noon+T(A,d,lat);
  const t=h=>isNaN(h)?null:base+Math.round(h*60)*6e4;
  return[["Fajr",t(fj)],["Lever du soleil",t(sr),1],["Dhuhr",t(noon)],["Asr",t(as)],["Maghrib",t(ss)],["Isha",t(is)]];
}
/* ---- Affichage ---- */
const ICONS=["🌌","🌅","☀️","🌤️","🌇","🌙"];
const fmt=ms=>ms==null?"—":new Date(ms).toLocaleTimeString(L().locale,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
let today=[],tmrw=[],day="",listKey="";
function refresh(){
  verse();
  const has=S.lat!=null;
  $("empty").hidden=has;$("content").hidden=!has;
  const n=new Date();day=n.toDateString();listKey="";
  $("date").textContent=n.toLocaleDateString(L().locale,{weekday:"long",day:"numeric",month:"long"});
  const c=CITIES[S.city];
  $("whereTxt").textContent=!has?L().chooseLoc:S.src==="city"&&c?c[{fr:2,en:3,ar:4}[S.lang]]:S.src==="manual"?L().custom:L().myPos;
  if(has){
    today=compute(n);tmrw=compute(new Date(n.getFullYear(),n.getMonth(),n.getDate()+1));
    $("methodNote").textContent=L().methods[S.meth];
    tick();
  }
  qibla();
}
function tick(){
  if(new Date().toDateString()!==day)return refresh();
  if(S.lat==null)return;
  const now=Date.now();
  /* compute() renvoie toujours le même ordre : l’indice donne le nom traduit. */
  let i=today.findIndex(p=>!p[2]&&p[1]!=null&&p[1]>now);
  const isTomorrow=i<0,nx=isTomorrow?tmrw[0]:today[i];if(isTomorrow)i=0;
  const s=nx[1]==null?0:Math.max(0,Math.ceil((nx[1]-now)/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),l=L();
  $("nname").textContent=l.names[i]+(isTomorrow?" · "+l.tomorrow:"");
  $("ntime").textContent=fmt(nx[1]);
  $("cd").textContent=(h?h+" "+l.h+" ":"")+m+" "+l.min+(h?"":" "+s%60+" "+l.s);
  $("cd").dir=l.dir;
  const key=S.lang+i+isTomorrow+today.filter(p=>p[1]<=now).length;
  if(key===listKey)return;listKey=key;
  $("times").innerHTML=today.map((p,k)=>{
    const cls=[!isTomorrow&&k===i?"on":p[1]!=null&&p[1]<=now?"past":"",p[2]?"soft":""].join(" ");
    return '<li class="'+cls+'"'+(cls.startsWith("on")?' aria-current="true"':"")+'><span class="ic" aria-hidden="true">'+ICONS[k]+'</span><span class="nm">'+l.names[k]+'</span><b dir="ltr">'+fmt(p[1])+"</b></li>"}).join("");
}
setInterval(tick,1000);

/* ---- Verset du jour : change à minuit, heure du téléphone ---- */
function verse(){
  const n=new Date(),k=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5);
  const [s,a,ar,fr,en]=VERSES[k%VERSES.length];
  $("vAr").textContent=ar;
  $("vTr").textContent={fr,en,ar:""}[S.lang];$("vTr").hidden=S.lang==="ar";$("vNote").hidden=S.lang==="ar";
  $("vRef").textContent=S.lang==="ar"?"سورة "+SURAHS[s][1]+" · الآية "+a:SURAHS[s][0]+" · "+s+":"+a;
}

/* ---- Qibla : azimut initial sur l’ellipsoïde WGS84 (Vincenty) ---- */
function bearing(lat1,lng1,lat2,lng2){
  const f=1/298.257223563,U1=Math.atan((1-f)*Math.tan(lat1*R)),U2=Math.atan((1-f)*Math.tan(lat2*R)),L=(lng2-lng1)*R;
  const sU1=Math.sin(U1),cU1=Math.cos(U1),sU2=Math.sin(U2),cU2=Math.cos(U2);
  let lam=L,sl,cl,ss,cs,sg,ca2,c2m;
  for(let i=0;i<100;i++){
    sl=Math.sin(lam);cl=Math.cos(lam);
    ss=Math.hypot(cU2*sl,cU1*sU2-sU1*cU2*cl);if(ss<1e-12)return null;
    cs=sU1*sU2+cU1*cU2*cl;sg=Math.atan2(ss,cs);
    const sa=cU1*cU2*sl/ss;ca2=1-sa*sa;c2m=ca2?cs-2*sU1*sU2/ca2:0;
    const C=f/16*ca2*(4+f*(4-3*ca2)),prev=lam;
    lam=L+(1-C)*f*sa*(sg+C*ss*(c2m+C*cs*(-1+2*c2m*c2m)));
    if(Math.abs(lam-prev)<1e-12)break;
  }
  return fx(Math.atan2(cU2*Math.sin(lam),cU1*sU2-sU1*cU2*Math.cos(lam))/R,360);
}
let qb=0,near=false,km=0;
function qibla(){
  if(S.lat!=null){
    const b=bearing(S.lat,S.lng,K.lat,K.lng);near=b==null;qb=near?0:b;
    const a=sin((K.lat-S.lat)/2)**2+cos(S.lat)*cos(K.lat)*sin((K.lng-S.lng)/2)**2;km=12742*Math.asin(Math.sqrt(a));
  }
  draw();
}
/* ---- Boussole ---- */
let hd=null,aligned=false,lowAcc=false,compOn=false,compState="waiting";
const iosPerm=typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function";
function draw(){
  const l=L(),has=S.lat!=null;
  $("north").textContent=l.north;
  $("dial").setAttribute("transform","rotate("+(hd==null?0:-hd)+")");
  $("km").setAttribute("transform","rotate("+qb+")");
  $("km").style.display=has&&!near?"":"none";
  $("compass").setAttribute("aria-label",l.qiblaTitle);
  $("qinfo").textContent=!has?"":near?l.atKaaba:l.qinfo.replace("{a}",Math.round(qb)).replace("{d}",Math.round(km).toLocaleString(l.locale));
  $("compBtn").hidden=!(has&&iosPerm&&!compOn);
  let msg,ok=false;
  if(!has)msg=l.noPlace;
  else if(near)msg=l.atKaaba;
  else if(hd==null)msg=compState==="refused"?l.refused:compState==="none"?l.noCompass.replace("{n}",Math.round(qb)):iosPerm&&!compOn?l.tapCompass:l.waiting;
  else if(lowAcc)msg=l.calibrate;
  else{
    const turn=fx(qb-hd+180,360)-180;ok=Math.abs(turn)<3;
    msg=ok?l.aligned:(turn>0?l.right:l.left).replace("{n}",Math.round(Math.abs(turn)));
  }
  if($("cmsg").textContent!==msg)$("cmsg").textContent=msg;
  $("compass").parentElement.classList.toggle("ok",ok);
  if(ok&&!aligned&&!$("v-qibla").hidden&&navigator.vibrate)navigator.vibrate(40);aligned=ok;
}
function onO(e){
  let h=null;
  if(typeof e.webkitCompassHeading==="number"){h=e.webkitCompassHeading;lowAcc=e.webkitCompassAccuracy<0||e.webkitCompassAccuracy>25}
  else if(e.alpha!=null&&(e.absolute||e.type==="deviceorientationabsolute")){
    /* Téléphone à plat : cap du haut de l’appareil (axe Y), projeté à l’horizontale. */
    const x=(e.beta||0)*R,z=e.alpha*R;
    h=fx(Math.atan2(-Math.sin(z)*Math.cos(x),Math.cos(z)*Math.cos(x))/R,360)}
  if(h==null)return;
  h=fx(h+((screen.orientation&&screen.orientation.angle)||0),360);
  hd=hd==null?h:fx(hd+0.25*(fx(h-hd+180,360)-180),360);
  draw();
}
async function startCompass(){
  if(compOn)return;
  try{
    const refused=iosPerm&&await DeviceOrientationEvent.requestPermission()!=="granted";
    /* On écoute même après un refus : certains navigateurs envoient quand même le cap. */
    addEventListener("deviceorientationabsolute",onO,true);addEventListener("deviceorientation",onO,true);
    if(refused){compState="refused";return draw()}
    compOn=true;compState="waiting";
    setTimeout(()=>{if(hd==null){compState="none";draw()}},4000);
  }catch(e){compState="none"}
  draw();
}

/* ---- Position ---- */
let lastTry=0,statusKey="";
function status(k){statusKey=k;$("status").hidden=!k;$("status").textContent=k?L()[k]:""}
async function getPosition(){
  const opt={enableHighAccuracy:true,timeout:20000,maximumAge:30000};
  const G=native&&window.Capacitor.Plugins.Geolocation;
  if(G)return G.getCurrentPosition(opt);
  return new Promise((ok,ko)=>navigator.geolocation?navigator.geolocation.getCurrentPosition(ok,ko,opt):ko(new Error("no geolocation")));
}
let request=0;
async function locate(asked){
  lastTry=Date.now();const id=++request;
  if(asked)status("locating");
  try{
    const p=await getPosition();
    if(id!==request)return; /* l’utilisateur a choisi autre chose entre-temps */
    S.lat=p.coords.latitude;S.lng=p.coords.longitude;S.acc=p.coords.accuracy;S.src="gps";S.city=null;save();status("");refresh();
  }catch(e){if(id===request&&(asked||S.lat==null))status("denied")}
}
const autoLocate=()=>{if(!document.hidden&&S.done&&S.src==="gps"&&Date.now()-lastTry>6e4)locate(false)};
document.addEventListener("visibilitychange",()=>{if(!document.hidden){tick();autoLocate()}});
setInterval(autoLocate,6e5);
function setPlace(lat,lng,src,city){request++;S.lat=lat;S.lng=lng;S.acc=null;S.src=src;S.city=city;save();status("");refresh()}

/* ---- Navigation, langue, réglages ---- */
function go(v){
  document.querySelectorAll(".view").forEach(x=>x.hidden=x.id!=="v-"+v);
  document.querySelectorAll("nav button").forEach(b=>b.dataset.go===v?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
  scrollTo(0,0);
  if(v==="qibla"&&!iosPerm)startCompass();
}
function applyLang(){
  const l=L();
  document.documentElement.lang=S.lang;document.documentElement.dir=l.dir;
  document.documentElement.style.setProperty("--s",S.size);
  document.querySelectorAll("[data-i]").forEach(e=>e.textContent=l[e.dataset.i]);
  $("city").replaceChildren(new Option(l.choose,""),...CITIES.map((c,i)=>new Option(c[{fr:2,en:3,ar:4}[S.lang]],i)));
  $("city").value=S.src==="city"?S.city:"";
  $("meth").replaceChildren(...Object.keys(M).map(k=>new Option(l.methods[k],k)));
  $("meth").value=S.meth;$("asr").value=S.asr;
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===S.lang));
  document.querySelectorAll("[data-size]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.size===S.size));
  document.querySelector('a[href^="privacy"]').href="privacy.html#"+S.lang;
  if(statusKey)status(statusKey);
  refresh();
}
const on=(sel,fn)=>document.querySelectorAll(sel).forEach(b=>b.addEventListener("click",()=>fn(b)));
on("[data-go]",b=>go(b.dataset.go));
on("[data-lang]",b=>{S.lang=b.dataset.lang;save();applyLang()});
on("[data-size]",b=>{S.size=+b.dataset.size;save();applyLang()});
const finish=()=>{S.done=true;save();$("welcome").hidden=true;$("app").inert=$("nav").inert=false};
on("[data-pick]",b=>{S.lang=b.dataset.pick;save();applyLang();$("w1").hidden=true;$("w2").hidden=false});
on("#wBack",()=>{$("w2").hidden=true;$("w1").hidden=false});
on("#wGps",()=>{finish();locate(true)});
on("#wCity",()=>{finish();go("settings");$("locTitle").scrollIntoView()});
on("#where",()=>{go("settings");$("locTitle").scrollIntoView()});
on("#relocate",()=>{go("prayers");locate(true)});
on("#compBtn",startCompass);
$("city").onchange=e=>{const c=CITIES[e.target.value];if(e.target.value===""||!c)return;setPlace(c[0],c[1],"city",+e.target.value);go("prayers")};
on("#mset",()=>{
  const num=v=>{v=v.trim().replace(",",".").replace("−","-");return v===""?NaN:Number(v)};
  const la=num($("mlat").value),ln=num($("mlng").value);
  if(!(Math.abs(la)<=90&&Math.abs(ln)<=180))return status("invalid");
  setPlace(la,ln,"manual",null);go("prayers")});
$("meth").onchange=e=>{S.meth=e.target.value;save();refresh()};
$("asr").onchange=e=>{S.asr=+e.target.value;save();refresh()};

applyLang();go("prayers");
if(!S.done){$("welcome").hidden=false;$("app").inert=$("nav").inert=true}else autoLocate();
if(!native&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
