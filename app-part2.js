  var L="uz"; try{L=localStorage.getItem("ep_lang")||""}catch(e){}
  if(!T[L]){var n=(navigator.language||"uz").slice(0,2);L=T[n]?n:"uz"}
  function t(k){return T[L][k]||k}
  function apply(){
    document.documentElement.lang=L;$("lang").value=L;
    [].forEach.call(document.querySelectorAll("[data-i]"),function(e){e.textContent=t(e.dataset.i)});
    [].forEach.call(document.querySelectorAll("[data-p]"),function(e){e.placeholder=t(e.dataset.p)});
    count();refresh();fillAc();
  }
  $("lang").onchange=function(){L=this.value;try{localStorage.setItem("ep_lang",L)}catch(e){}apply()};

  // theme
  var th=null;try{th=localStorage.getItem("ep_theme")}catch(e){}
  if(!th)th=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";
  document.documentElement.dataset.theme=th;
  $("theme").onclick=function(){th=th==="dark"?"light":"dark";document.documentElement.dataset.theme=th;try{localStorage.setItem("ep_theme",th)}catch(e){}};

  var AC={blue:"🔵",green:"🟢",orange:"🟠",pink:"🩷",purple:"🟣"},ac="blue";
  var CN={uz:{blue:"Koʻk",green:"Yashil",orange:"Toʻq sariq",pink:"Pushti",purple:"Binafsha"},en:{blue:"Blue",green:"Green",orange:"Orange",pink:"Pink",purple:"Purple"},ru:{blue:"Синий",green:"Зелёный",orange:"Оранжевый",pink:"Розовый",purple:"Фиолетовый"},tr:{blue:"Mavi",green:"Yeşil",orange:"Turuncu",pink:"Pembe",purple:"Mor"}};
  try{ac=localStorage.getItem("ep_accent")||"blue"}catch(e){}if(!AC[ac])ac="blue";
  function fillAc(){var s=$("accent");s.innerHTML="";Object.keys(AC).forEach(function(k){var o=document.createElement("option");o.value=k;o.textContent=AC[k]+" "+CN[L][k];s.appendChild(o)});s.value=ac}
  function setAc(a){ac=a;document.documentElement.dataset.accent=a;try{localStorage.setItem("ep_accent",a)}catch(e){}}
  $("accent").onchange=function(){setAc(this.value)};
  setAc(ac);

  // in-app browser
  var blocked=false;
  var ua=navigator.userAgent||"";
  var inApp=/FBAN|FBAV|Instagram|Telegram|WhatsApp|Line\/|MicroMessenger|Snapchat|TikTok|musical_ly|Twitter|LinkedInApp|; wv\)/i.test(ua)||(/iPhone|iPad/.test(ua)&&!/Safari|CriOS|FxiOS/.test(ua)&&!navigator.standalone);
  var stayed=false;try{stayed=sessionStorage.getItem("stay")}catch(e){}
  if(inApp&&!stayed&&/^https?:$/.test(location.protocol)){$("inapp").classList.add("show");blocked=true;var u=location.href.replace(/^https?:\/\//,"");
    if(/Android/i.test(ua)){$("chrome").style.display="";$("chrome").onclick=function(){location.href="intent://"+u+"#Intent;scheme="+location.protocol.slice(0,-1)+";package=com.android.chrome;end"}}
    else if(/iPhone|iPad/.test(ua)){$("iosHint").hidden=false}}
  function copyText(s,ok){
    function fb(){var a=document.createElement("textarea");a.value=s;document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){}a.remove()}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(ok,fb);else fb()}
  $("copyLink").onclick=function(){copyText(location.href,function(){$("copied").textContent=t("copied")})};
  $("stay").onclick=function(){try{sessionStorage.setItem("stay","1")}catch(e){}$("inapp").classList.remove("show")};

  // inputs
  function count(){$("count").textContent=$("text").value.length+" "+t("chars")}
  $("text").oninput=count;
  $("clear").onclick=function(){$("text").value="";count();$("text").focus()};
  $("paste").onclick=function(){if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(function(s){$("text").value+=s;count()},function(){$("text").focus()});else $("text").focus()};
  $("depth").onclick=function(e){var b=e.target.closest("button");if(!b)return;depth=b.dataset.d;mark();try{localStorage.setItem("ep_depth",depth)}catch(x){}};
  function mark(){[].forEach.call($("depth").children,function(x){x.classList.toggle("on",x.dataset.d===depth)})}
  try{depth=localStorage.getItem("ep_depth")||"quick"}catch(e){}mark();
  var imgs=[],aud=null;
  function chips(){var c=$("chips");c.innerHTML="";
    imgs.concat(aud?[aud]:[]).forEach(function(f){var s=document.createElement("span");s.className="chip";s.textContent=f.name;
      var x=document.createElement("i");x.textContent="×";x.onclick=function(){if(f===aud)aud=null;else imgs.splice(imgs.indexOf(f),1);chips()};s.appendChild(x);c.appendChild(s)})}
  $("img").onchange=function(){imgs=imgs.concat([].slice.call(this.files)).slice(0,4);this.value="";chips()};
  $("aud").onchange=function(){aud=this.files[0]||null;this.value="";chips()};
  function b64(f){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result).split(",")[1])};r.onerror=no;r.readAsDataURL(f)})}
  function shrink(f){return new Promise(function(ok,no){var im=new Image(),u=URL.createObjectURL(f);
    im.onload=function(){var s=Math.min(1,1280/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;
      c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok({mime:"image/jpeg",data:c.toDataURL("image/jpeg",.8).split(",")[1]})};im.onerror=no;im.src=u})}

  // markdown
  function esc(s){return s.replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  function md(s){var h="",ul=false;
    esc(s).split("\n").forEach(function(l){l=l.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");var m;
      if(m=l.match(/^\s*#{1,4}\s+(.*)/)){if(ul){h+="</ul>";ul=false}h+="<h2>"+m[1]+"</h2>"}
      else if(m=l.match(/^\s*[-*]\s+(.*)/)){if(!ul){h+="<ul>";ul=true}h+="<li>"+m[1]+"</li>"}
      else if(!l.trim()){if(ul){h+="</ul>";ul=false}}
      else{if(ul){h+="</ul>";ul=false}h+="<p>"+l+"</p>"}});return h+(ul?"</ul>":"")}
  function li(a,f){return"<ul>"+a.map(f).join("")+"</ul>"}
  function renderPack(p){var h="";
    if(p.summary&&p.summary.length)h+="<h2>"+t("sSummary")+"</h2>"+li(p.summary,function(x){return"<li>"+esc(x)+"</li>"});
    if(p.formulas&&p.formulas.length)h+="<h2>"+t("sFormulas")+"</h2>"+li(p.formulas,function(x){return"<li><code>"+esc(x)+"</code></li>"});
    if(p.concepts&&p.concepts.length)h+="<h2>"+t("sConcepts")+"</h2>"+p.concepts.map(function(c){return"<p><b>"+esc(c.term)+"</b>: "+esc(c.def)+"</p>"}).join("");
    if(p.questions&&p.questions.length)h+="<h2>"+t("sQuestions")+"</h2>"+p.questions.map(function(c){return"<details><summary>"+esc(c.q)+"</summary><p>"+esc(c.a)+"</p></details>"}).join("");
    if(p.cards&&p.cards.length)h+="<h2>"+t("sCards")+"</h2>"+p.cards.map(function(c){return"<div class='fc' tabindex='0' role='button'><span>"+esc(c.f)+"</span><span hidden>"+esc(c.b)+"</span></div>"}).join("");
    return h}
  function packText(p){var o=[];
    function sec(k,a){if(a&&a.length)o.push("## "+t(k),a.join("\n"),"")}
    sec("sSummary",(p.summary||[]).map(function(x){return"- "+x}));sec("sFormulas",p.formulas);
    sec("sConcepts",(p.concepts||[]).map(function(c){return"- "+c.term+": "+c.def}));
    sec("sQuestions",(p.questions||[]).map(function(c){return"Q: "+c.q+"\nA: "+c.a}));
    sec("sCards",(p.cards||[]).map(function(c){return"- "+c.f+" -> "+c.b}));return o.join("\n")}
  function flip(e){var c=e.target.closest&&e.target.closest(".fc");if(!c)return;if(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" ")return;e.preventDefault();
    var s=c.children,b=c.classList.toggle("back");s[0].hidden=b;s[1].hidden=!b}
  $("out").addEventListener("click",flip);$("out").addEventListener("keydown",flip);
  function show(x){if(!x){last="";$("out").innerHTML="";$("acts").style.display="none";return}
    if(typeof x==="string"){last=x;$("out").innerHTML=md(x)}else{last=packText(x);$("out").innerHTML=renderPack(x)}$("acts").style.display="flex"}

  // saved lessons
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
  function store(a){try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,50)))}catch(e){}}
  function refresh(){var a=load();$("cnt").textContent=a.length;$("list").innerHTML=a.length?"":"<p class='meta'>"+t("none")+"</p>";$("delAll").style.display=a.length?"":"none";
    a.forEach(function(it,i){var d=document.createElement("div");d.className="item";var b=document.createElement("b");b.textContent=it.title;
      b.onclick=function(){show(it.pack||it.text);$("saved").classList.remove("show");$("out").scrollIntoView()};
      var x=document.createElement("button");x.textContent=t("del");x.onclick=function(){var z=load();z.splice(i,1);store(z);refresh()};
      d.appendChild(b);d.appendChild(x);$("list").appendChild(d)})}
  $("savedBtn").onclick=function(){refresh();$("saved").classList.add("show")};
  $("closeSaved").onclick=function(){$("saved").classList.remove("show")};
  $("delAll").onclick=function(){if(confirm(t("confirm"))){store([]);refresh()}};

  // result actions
  function say(m,e,l){$("status").textContent=m;$("status").className=(e?"err":"")+(l?" load":"")}
  $("cp").onclick=function(){copyText(last,function(){say(t("copiedOk"))})};
