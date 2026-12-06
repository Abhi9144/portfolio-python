(function(){
var SRC=document.documentElement.outerHTML;
var D=window.PORTFOLIO_DATA,app=document.getElementById("app"),adm=document.getElementById("adm"),tk=0;
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function cards(a){return a.map(function(x){return '<div class="glass card"><div class="ic">'+e(x[0])+'</div><h3>'+e(x[1])+'</h3><p>'+e(x[2])+'</p>'+(/^https?:\/\//.test(x[3]||'')?'<a class="lk" href="'+e(x[3])+'" target="_blank" rel="noopener">Open ↗</a>':'')+'</div>'}).join("")}

function photoCards(a,key){
  if(!a||!a.length) return '<p style="color:var(--muted);text-align:center">No photos yet.</p>';
  return a.map(function(x, idx){
    return '<div class="pg-item" onclick="openLb(\''+key+'\','+idx+')">'+
      '<img alt="'+e(x[0])+'" src="'+e(x[2])+'" loading="lazy">'+
      '<div class="pg-cap">'+
        (x[3]?'<span class="pg-tag">'+e(x[3])+'</span>':'')+
        '<h3>'+e(x[0])+'</h3>'+
        '<p>'+e(x[1])+'</p>'+
      '</div></div>';
  }).join("");
}

function render(){var T=D.theme||{};['a','b','c'].forEach(function(k){if(T[k])document.documentElement.style.setProperty('--'+k,T[k])});
applyBg();var sch=/^https?:\/\//.test(D.schedule||"")?D.schedule:"";
app.innerHTML='<nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#journey">Journey</a><a href="#photographs" onclick="openGalleryDirect()">📸 Photographs</a><a href="#contact">Contact</a>'+(sch?'<a class="sch" href="'+e(sch)+'" target="_blank" rel="noopener">📅 Schedule</a>':'')+'</nav>'+
'<header class="hero glass rv"><div><div class="hi">👋 Hello, I’m</div><h1>'+e(D.name)+'</h1><div class="role">I’m into <b id="typed"></b><span class="cur"></span></div>'+
'<div class="chips"><span class="chip">🎓 '+e(D.college)+'</span><span class="chip">🧠 '+e(D.branch)+'</span><span class="chip">📍 '+e(D.loc)+'</span></div>'+
'<div class="btns"><a class="btn p" href="#contact">Get in touch</a><a class="btn s" href="'+e(D.linkedin)+'" target="_blank" rel="noopener">LinkedIn ↗</a></div></div>'+
'<div class="photo"><img alt="'+e(D.name)+'" src="'+e(D.photo)+'"><span class="ball">🏐</span></div></header>'+(sch?'<a class="sched rv" href="'+e(sch)+'" target="_blank" rel="noopener" style="text-decoration:none;color:var(--text)"><div><span class="tag">✨ Featured</span><h3>📅 View the Schedule</h3><p>Check out the live schedule.</p></div><span class="btn p">Open Schedule ↗</span></a>':'')+
'<section id="about" class="rv"><h2>About me</h2><div class="glass about">'+e(D.about)+'</div></section>'+
'<section class="rv"><h2>What I love</h2><div class="grid">'+cards(D.loves)+'</div></section>'+
'<section id="skills" class="rv"><h2>Skills & learning</h2><div class="glass about" style="color:var(--text)">'+D.skills.map(function(s){return '<div class="skill"><div><span>'+e(s[0])+'</span><span>'+e(s[1])+' · '+(Number(s[2])||0)+'%</span></div><div class="bar"><i data-w="'+(Number(s[2])||0)+'"></i></div></div>'}).join("")+'</div></section>'+
'<section id="projects" class="rv"><h2>Projects</h2><div class="grid">'+cards(D.projects)+'</div></section>'+
'<section id="photographs" class="rv"><h2>Photography</h2>'+
'<div class="glass photo-banner" onclick="toggleGallery()"><div><span class="tag" style="display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#fff;background:var(--a);padding:3px 10px;border-radius:99px">📸 Captured Moments</span><h3>Photography</h3><p>Moments I clicked out of passion, and a few frames of me.</p></div><span class="btn p" id="gBtn">View Photographs ▾</span></div>'+
'<div id="gDrawer" class="photo-drawer"><h3 class="sub">📷 Clicked by me</h3><div class="photo-grid">'+photoCards(D.photographs,"photographs")+'</div><h3 class="sub">🙂 Me</h3><div class="photo-grid">'+photoCards(D.myphotos,"myphotos")+'</div></div>'+
'</section>'+
'<section id="journey" class="rv"><h2>My journey</h2><div class="glass about"><div class="tl">'+D.journey.map(function(j){return '<div><small>'+e(j[0])+'</small><br><b style="color:var(--text)">'+e(j[1])+'</b><p>'+e(j[2])+'</p></div>'}).join("")+'</div></div></section>'+
'<section id="contact" class="rv"><h2>Let’s connect</h2><div class="contact"><a class="glass" href="mailto:'+e(D.email)+'"><small>✉️ Email</small>'+e(D.email)+'</a><a class="glass" href="'+e(D.linkedin)+'" target="_blank" rel="noopener"><small>💼 LinkedIn</small>'+e(D.name)+'</a></div></section>'+
'<footer>Made with ❤️ by '+e(D.name)+'</footer>';
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");x.target.querySelectorAll(".bar i").forEach(function(b){b.style.width=b.dataset.w+"%"});io.unobserve(x.target)}})},{threshold:.1});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});
typing();
}

window.toggleGallery=function(){
  var d=document.getElementById("gDrawer"),b=document.getElementById("gBtn");
  if(!d)return;
  if(d.classList.contains("open")){
    d.classList.remove("open");
    if(b)b.textContent="View Photographs ▾";
  }else{
    d.classList.add("open");
    if(b)b.textContent="Hide Photographs ▴";
  }
};

window.openGalleryDirect=function(){
  var d=document.getElementById("gDrawer"),b=document.getElementById("gBtn");
  if(d&&!d.classList.contains("open")){
    d.classList.add("open");
    if(b)b.textContent="Hide Photographs ▴";
  }
};

window.openLb=function(key,idx){
  var item=(D[key]||[])[idx];
  if(!item)return;
  document.getElementById("lb-img").src=item[2];
  document.getElementById("lb-title").textContent=item[0];
  document.getElementById("lb-desc").textContent=item[1];
  document.getElementById("lb").classList.add("open");
};

window.closeLb=function(e){
  if(!e || e.target.id==="lb" || e.target.classList.contains("lb-close")){
    document.getElementById("lb").classList.remove("open");
  }
};

function typing(){var id=++tk,w=D.typed.length?D.typed:[""],i=0,j=0,d=false,el=document.getElementById("typed");
function t(){if(id!==tk||!el)return;var s=w[i];el.textContent=s.slice(0,j);
if(!d&&j<s.length){j++;setTimeout(t,80)}else if(!d){d=true;setTimeout(t,1400)}else if(j>0){j--;setTimeout(t,35)}else{d=false;i=(i+1)%w.length;setTimeout(t,300)}}
t()}

function $(id){return document.getElementById(id)}
function msg(t){var m=$("m");if(m)m.textContent=t}
var TABS=["Profile","Skills","Projects","Loves","Journey","Clicked","Me","Slideshow","Background","Look","Cloud","Security"],tab=0,tok=null,tm,last="";
var LS={skills:["Skill","Label (Learning / Strong…)","Percent"],projects:["Emoji","Title","Description","Link (optional)"],loves:["Emoji","Title","Description"],journey:["Tag","Title","Description"],photographs:["Title","Description","Image","Tag"],myphotos:["Title","Description","Image","Tag"],bgphotos:["Name","Note","Image"]};
var NEW={skills:["New skill","Learning","30"],projects:["✨","New project","Describe it",""],loves:["⭐","Title","Description"],journey:["Tag","Title","Description"],photographs:["New photo","Caption","","Tag"],myphotos:["New photo","Caption","","Tag"],bgphotos:["New background","",""]};
var PF=[["name","Name"],["college","College"],["branch","Branch"],["loc","Location"],["email","Email"],["linkedin","LinkedIn URL"],["schedule","Schedule link (empty hides it)"],["typed","Typing words, comma separated"],["about","About me",1]];
var AR={Skills:"skills",Projects:"projects",Loves:"loves",Journey:"journey",Clicked:"photographs",Me:"myphotos",Slideshow:"bgphotos"};
function fb(){return D.fb&&D.fb.url?D.fb.url.replace(/\/$/,"")+"/portfolio.json":""}
function hash(a,p,b){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(a.trim().toLowerCase()+":"+p.replace(/\D/g,"").slice(-10)+":"+b)).then(function(x){return Array.from(new Uint8Array(x)).map(function(v){return v.toString(16).padStart(2,"0")}).join("")})}
app.addEventListener("click",function(ev){if(ev.target.id==="al"){ev.preventDefault();login()}});
function login(){
var first=!D.h;adm.hidden=false;
adm.innerHTML='<div class="panel glass"><h3>🔐 '+(first?"Create admin login":"Admin login")+'</h3>'+(first?'<div class="hint">First time: choose email, phone and password, then Download HTML and deploy it.</div>':'')+'<label>Email</label><input id="le" type="email" autocomplete="username"><label>Phone number</label><input id="lh" type="tel" autocomplete="tel"><label>Password</label><input id="lp" type="password" autocomplete="current-password"><div id="m" class="msg"></div><div class="row"><button class="btn p" id="lg">'+(first?"Create & open":"Login")+'</button><button class="btn s" id="lc">Close</button></div></div>';
$("lc").onclick=function(){adm.hidden=true};
$("lg").onclick=function(){var em=$("le").value.trim(),ph=$("lh").value,pw=$("lp").value;if(!em||ph.replace(/\D/g,"").length<10||!pw)return msg("Enter email, 10-digit phone and password.");
hash(em,ph,pw).then(function(h){if(!first&&h!==D.h)return msg("Wrong email, phone or password.");
function ok(n){D.h=h;editor();if(n)msg(n)}
if(!(D.fb&&D.fb.key))return ok();
msg("Signing in…");fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key="+D.fb.key,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:em,password:pw,returnSecureToken:true})}).then(function(r){return r.json()}).then(function(j){if(j.idToken){tok=j.idToken;ok()}else if(first)msg("Cloud login failed: "+((j.error&&j.error.message)||"unknown"));else ok("Cloud sign-in failed — edits stay on this device.")}).catch(function(){first?msg("Network error."):ok("Offline — edits stay on this device.")})})}}
function inp(a,v){return '<input '+a+' value="'+e(v)+'">'}
function body(){var t=TABS[tab],a=AR[t];
if(t=="Profile")return PF.map(function(f){var v=f[0]=="typed"?D.typed.join(", "):(D[f[0]]||"");return '<label>'+f[1]+'</label>'+(f[2]?'<textarea data-k="'+f[0]+'">'+e(v)+'</textarea>':inp('data-k="'+f[0]+'"',v))}).join("")+'<label>Profile photo</label><div class="pr"><img class="th" src="'+e(D.photo)+'"><input type="file" accept="image/*" data-pf="1"></div>';
if(a)return (D[a]||[]).map(function(r,i){var at='data-a="'+a+'" data-i="'+i+'"';return '<div class="it"><div class="ih"><b>#'+(i+1)+'</b><span><button class="btn s sm" data-act="up" '+at+'>↑</button><button class="btn s sm" data-act="del" '+at+'>🗑</button></span></div>'+LS[a].map(function(n,j){var v=r[j]||"",c=at+' data-j="'+j+'"';
if(a=="skills"&&j==2)return '<label>'+n+': <b>'+v+'%</b></label><input type="range" min="0" max="100" '+c+' value="'+e(v)+'">';
if(LS[a][j]=="Image")return '<label>'+n+' (upload or paste URL)</label><div class="pr"><img class="th" src="'+e(v)+'" alt=""><div style="flex:1"><input type="file" accept="image/*" '+c+'>'+inp(c+' placeholder="https://… or uploaded"',v.indexOf("data:")==0?"":v)+'</div></div>';
return '<label>'+n+'</label>'+inp(c,v)}).join("")+'</div>'}).join("")+'<button class="btn p" data-act="add" data-a="'+a+'">＋ Add new</button>';
if(t=="Background"){var B=D.bg;return '<div class="hint">Slideshow photos are managed in the Slideshow tab.</div><label>Mode</label><select data-bg="mode">'+[["aurora","Aurora blobs (original)"],["color","Solid colour"],["gradient","Gradient"],["photo","Single photo (first slideshow photo)"],["slideshow","Photo slideshow"]].map(function(o){return '<option value="'+o[0]+'"'+(B.mode==o[0]?' selected':'')+'>'+o[1]+'</option>'}).join("")+'</select><label>Colour 1</label><input type="color" data-bg="color" value="'+B.color+'"><label>Colour 2 (gradient)</label><input type="color" data-bg="color2" value="'+B.color2+'"><label>Photo blur: <b>'+B.blur+'px</b></label><input type="range" min="0" max="30" data-bg="blur" value="'+B.blur+'"><label>Darken photo: <b>'+B.dim+'%</b></label><input type="range" min="0" max="80" data-bg="dim" value="'+B.dim+'"><label>Slide change every: <b>'+B.interval+'s</b></label><input type="range" min="3" max="20" data-bg="interval" value="'+B.interval+'"><label><input type="checkbox" data-bg="zoom"'+(B.zoom?' checked':'')+'>Slow zoom effect</label><label><input type="checkbox" data-bg="auto"'+(B.auto?' checked':'')+'>Auto-match text & card colours to the background</label>'}
if(t=="Security")return '<div class="hint">Login needs email + phone + password. Your phone is never shown on the site; only a hash is stored.</div><label>Email</label><input id="se"><label>Phone</label><input id="sp" type="tel"><label>New password (6+ characters)</label><input id="sw" type="password"><button class="btn p" style="margin-top:12px" data-act="sec">Update login</button>';
if(t=="Look"){var T=D.theme||{};return '<div class="hint">Pick the three accent colours of your site.</div>'+[["a","Main accent","#7c6cff"],["b","Warm accent","#ff7a45"],["c","Cool accent","#22d3ee"]].map(function(c){return '<label>'+c[1]+'</label><input type="color" data-t="'+c[0]+'" value="'+(T[c[0]]||c[2])+'">'}).join("")}
var f=D.fb||{};return '<div class="hint">Makes every edit appear on all phones & computers. One-time free Firebase setup:</div><ol><li>console.firebase.google.com → new project → Build → <b>Realtime Database</b> → Create.</li><li>Build → <b>Authentication</b> → enable Email/Password → add user <b>'+e(D.email)+'</b> with your admin password.</li><li>Realtime Database → Rules → paste &amp; Publish:<br><code>{"rules":{"portfolio":{".read":true,".write":"auth.token.email === \''+e(D.email)+'\'"}}}</code></li><li>Paste the Database URL and Web API key below, press Save, then Download HTML and deploy once.</li></ol><label>Database URL</label>'+inp('data-fb="url" placeholder="https://xxxx-default-rtdb.firebaseio.com"',f.url||"")+'<label>Web API key</label>'+inp('data-fb="key"',f.key||"")}
function editor(){adm.hidden=false;adm.innerHTML='<div class="panel glass"><div class="ph"><h3>🛠 Admin Studio</h3><button class="btn s sm" data-act="close">✕ Close</button></div><div class="tabs">'+TABS.map(function(t,i){return '<button class="tb'+(i==tab?' on':'')+'" data-tab="'+i+'">'+t+'</button>'}).join("")+'</div><div>'+body()+'</div><div id="m" class="msg"></div><div class="row stick"><button class="btn p" data-act="save">💾 Save</button><button class="btn s" data-act="dl">⬇ Download HTML</button></div></div>'}
adm.addEventListener("input",function(ev){var t=ev.target,d=t.dataset;if(t.type=="file")return;
if(d.k)D[d.k]=d.k=="typed"?t.value.split(",").map(function(s){return s.trim()}).filter(Boolean):t.value;
else if(d.a&&d.j!=null){D[d.a][d.i][d.j]=t.value;if(t.type=="range")t.previousElementSibling.querySelector("b").textContent=t.value+"%"}
else if(d.t){(D.theme=D.theme||{})[d.t]=t.value}
else if(d.bg){var B=D.bg;B[d.bg]=t.type=="checkbox"?t.checked:t.type=="range"?+t.value:t.value;if(t.type=="range")t.previousElementSibling.querySelector("b").textContent=t.value+(d.bg=="interval"?"s":d.bg=="dim"?"%":"px")}
else if(d.fb){(D.fb=D.fb||{})[d.fb]=t.value.trim();return}
clearTimeout(tm);tm=setTimeout(render,350)});
adm.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;var d=b.dataset,i=+d.i;
if(d.tab!=null){tab=+d.tab;editor()}
else if(d.act=="close")adm.hidden=true;
else if(d.act=="add"){D[d.a].push(NEW[d.a].slice());editor();render()}
else if(d.act=="del"){if(confirm("Delete this item?")){D[d.a].splice(i,1);editor();render()}}
else if(d.act=="up"){if(i>0){var x=D[d.a];x.splice(i-1,0,x.splice(i,1)[0]);editor();render()}}
else if(d.act=="sec")sec();else if(d.act=="save")save();else if(d.act=="dl")dl()});
adm.addEventListener("change",function(ev){var t=ev.target,f=t.files&&t.files[0];if(!f)return;var d=t.dataset;
shrink(f,d.pf?460:1100,!!d.pf).then(function(u){if(d.pf)D.photo=u;else D[d.a][d.i][d.j]=u;editor();render();msg("Image added ✓ — press Save")})});
function shrink(f,m,sq){return new Promise(function(res){var im=new Image();im.onload=function(){var sx=0,sy=0,sw=im.width,sh=im.height;if(sq){var s=Math.min(sw,sh);sx=(sw-s)/2;sy=(sh-s)/2;sw=sh=s}var k=Math.min(1,m/Math.max(sw,sh)),c=document.createElement("canvas");c.width=Math.round(sw*k);c.height=Math.round(sh*k);c.getContext("2d").drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.8))};im.src=URL.createObjectURL(f)})}
function save(){try{localStorage.setItem("portfolio_data",JSON.stringify(D))}catch(x){}
var u=fb();if(!u)return msg("Saved on this device ✓ Open the Cloud tab to update all devices.");
if(!tok)return msg("Not signed in to cloud — log in again.");
var o=Object.assign({},D);delete o.h;delete o.fb;msg("Syncing…");
fetch(u+"?auth="+tok,{method:"PUT",body:JSON.stringify(o)}).then(function(r){if(!r.ok)throw Error("HTTP "+r.status);msg("Saved ✓ Live on every device within ~30 seconds.")}).catch(function(x){msg("Cloud save failed ("+x.message+"). Saved on this device only.")})}
function dl(){var out=SRC.replace(/(<script type="application\/json" id="data">)[\s\S]*?(<\/script>)/,function(m,a,b){return a+JSON.stringify(D).replace(/</g,"\\u003c")+b});var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([out],{type:"text/html"}));a.download="index.html";document.body.appendChild(a);a.click();a.remove()}
var bgEl=$("bg"),bgT=0,bgI=0,bgSig="";
function lum(r,g,b){return(.2126*r+.7152*g+.0722*b)/255}
function hexL(h){return lum(parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16))}
function theme(l){var ks=["--bg","--card","--text","--muted","--line"];if(l==null||!D.bg.auto)return ks.forEach(function(k){app.style.removeProperty(k)});
var v=l<.5?{"--bg":"#14172b","--card":"rgba(255,255,255,.12)","--text":"#f5f6ff","--muted":"#cdd1ea","--line":"rgba(255,255,255,.22)"}:{"--bg":"#f4f5ff","--card":"rgba(255,255,255,.76)","--text":"#161a33","--muted":"#4a5170","--line":"rgba(30,30,80,.16)"};for(var k in v)app.style.setProperty(k,v[k])}
function samp(u,cb){var im=new Image();im.onload=function(){var c=document.createElement("canvas");c.width=c.height=8;var x=c.getContext("2d");x.drawImage(im,0,0,8,8);var d=x.getImageData(0,0,8,8).data,s=0;for(var i=0;i<d.length;i+=4)s+=lum(d[i],d[i+1],d[i+2]);cb(s/64)};im.src=u}
function applyBg(){var B=D.bg=Object.assign({mode:"aurora",color:"#0b0d17",color2:"#2a1f5c",blur:6,dim:30,interval:7,zoom:true,auto:true},D.bg),ph=(D.bgphotos||[]).map(function(p){return p[2]}).filter(Boolean),m=B.mode;
if((m=="photo"||m=="slideshow")&&!ph.length)m="aurora";
document.documentElement.style.setProperty("--bgb",B.blur+"px");document.documentElement.style.setProperty("--dim",B.dim/100);
document.body.classList.toggle("noblob",m!="aurora");bgEl.className=(B.zoom?"zoom ":"")+(m=="color"||m=="gradient"?"flat":"");
var sig=JSON.stringify([m,B.color,B.color2,B.interval,B.auto,B.zoom,ph.length,ph[0]&&ph[0].length]);
if(m=="photo"||m=="slideshow"){var dm=1-B.dim/100;if(sig==bgSig)return}else{theme(m=="aurora"?null:m=="color"?hexL(B.color):(hexL(B.color)+hexL(B.color2))/2);if(sig==bgSig)return}
bgSig=sig;clearInterval(bgT);bgEl.innerHTML="";bgEl.style.background="";
if(m=="aurora")return void(bgEl.style.display="none");bgEl.style.display="";
if(m=="color"||m=="gradient")return void(bgEl.style.background=m=="color"?B.color:"linear-gradient(135deg,"+B.color+","+B.color2+")");
bgEl.innerHTML='<div class="bgl"></div><div class="bgl"></div>';var L=bgEl.children;
function show(i){var o=L[i%2];o.style.backgroundImage='url("'+ph[i]+'")';L[0].classList.toggle("on",o==L[0]);L[1].classList.toggle("on",o==L[1]);samp(ph[i],function(l){theme(l*(1-D.bg.dim/100))})}
bgI=0;show(0);if(m=="slideshow"&&ph.length>1)bgT=setInterval(function(){bgI=(bgI+1)%ph.length;show(bgI)},B.interval*1000)}
function sec(){var a=$("se").value,p=$("sp").value,w=$("sw").value;if(!a||p.replace(/\D/g,"").length<10||w.length<6)return msg("Need email, 10-digit phone and a 6+ character password.");hash(a,p,w).then(function(h){D.h=h;msg("Login updated ✓ press Save, then Download HTML.")})}
app.addEventListener("mousemove",function(ev){var c=ev.target.closest(".card,.contact a,.pg-item,.about");if(c){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(ev.clientX-r.left)+"px");c.style.setProperty("--my",(ev.clientY-r.top)+"px")}});
delete D.syncUrl;delete D.syncKey;delete D.phone;
function pull(){var u=fb();if(!u||!adm.hidden)return;fetch(u+"?t="+Date.now()).then(function(r){return r.json()}).then(function(r){if(!r||!r.name)return;var s=JSON.stringify(r);if(s===last)return;last=s;["loves","skills","projects","journey","photographs","myphotos","bgphotos","typed"].forEach(function(k){r[k]=r[k]||[]});Object.assign(D,r);render()}).catch(function(){})}
if(!fb()){try{var l=JSON.parse(localStorage.getItem("portfolio_data"));if(l&&l.name){var h0=D.h,f0=D.fb;Object.assign(D,l);D.h=h0;D.fb=f0}}catch(x){}}
render();
})();
