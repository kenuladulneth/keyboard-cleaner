(function(){
  var rows=[
    [["Escape","Esc",1.4],["_",0.6]].concat("F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12".split(" ").map(function(f){return [f,f,1]})),
    [["Backquote","`",1]].concat("1234567890".split("").map(function(n){return ["Digit"+n,n,1]}),[["Minus","-",1],["Equal","=",1],["Backspace","Back",2]]),
    [["Tab","Tab",1.5]].concat("QWERTYUIOP".split("").map(function(c){return ["Key"+c,c,1]}),[["BracketLeft","[",1],["BracketRight","]",1],["Backslash","\\",1.5]]),
    [["CapsLock","Caps",1.8]].concat("ASDFGHJKL".split("").map(function(c){return ["Key"+c,c,1]}),[["Semicolon",";",1],["Quote","'",1],["Enter","Enter",2.2]]),
    [["ShiftLeft","Shift",2.3]].concat("ZXCVBNM".split("").map(function(c){return ["Key"+c,c,1]}),[["Comma",",",1],["Period",".",1],["Slash","/",1],["ShiftRight","Shift",2.7]]),
    [["ControlLeft","Ctrl",1.4],["MetaLeft","Super",1.4],["AltLeft","Alt",1.4],["Space","Space",6.4],["AltRight","Alt",1.4],["MetaRight","Super",1.4],["ContextMenu","Menu",1.4],["ControlRight","Ctrl",1.4]]
  ];
  var $=function(i){return document.getElementById(i)};
  var board=$("board"),els={},touched={},active=false,timer=null,secs=0,holdT=null,holdS=0,total=0,celebrated=false;

  rows.forEach(function(r){
    var row=document.createElement("div");row.className="flex gap-1 sm:gap-1.5";
    r.forEach(function(k){
      if(k[0]==="_"){var g=document.createElement("div");g.style.flex=k[1]+" 1 0";row.appendChild(g);return;}
      var d=document.createElement("div");d.className="k";d.style.setProperty("--w",k[2]);d.textContent=k[1];
      els[k[0]]=d;total++;row.appendChild(d);
    });
    board.appendChild(row);
  });
  $("total").textContent=total;

  // soap bubbles
  var bw=$("bubbles");
  for(var i=0;i<16;i++){
    var b=document.createElement("span");
    var s=14+Math.random()*46;
    b.className="bubble animate-float";
    b.style.cssText="left:"+(Math.random()*100)+"%;width:"+s+"px;height:"+s+"px;--dur:"+(11+Math.random()*10).toFixed(1)+"s;--delay:-"+(Math.random()*18).toFixed(1)+"s;--sway:"+(Math.random()*80-40).toFixed(0)+"px";
    bw.appendChild(b);
  }

  function ripple(el){
    var r=document.createElement("span");r.className="rp animate-ripple";
    r.addEventListener("animationend",function(){r.remove()});
    el.appendChild(r);
  }
  function celebrate(){
    var rect=board.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
    for(var i=0;i<36;i++){
      var p=document.createElement("span");p.className="sp animate-burst";
      var a=Math.random()*Math.PI*2,d=80+Math.random()*220;
      p.style.cssText="left:"+cx+"px;top:"+cy+"px;background:"+(i%2?"var(--down)":"var(--accent)")+";--dx:"+(Math.cos(a)*d).toFixed(0)+"px;--dy:"+(Math.sin(a)*d).toFixed(0)+"px";
      p.addEventListener("animationend",function(){this.remove()});
      document.body.appendChild(p);
    }
  }
  function fmt(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
  function update(){
    var n=Object.keys(touched).length,pct=Math.round(n/total*100);
    $("count").textContent=n;$("pct").textContent=pct+"%";$("bar").style.width=pct+"%";
    var full=n===total,done=$("done");
    done.classList.toggle("hidden",!full);
    if(full&&!celebrated){celebrated=true;done.classList.add("animate-pop");celebrate();}
    if(!full){celebrated=false;done.classList.remove("animate-pop");}
  }
  function setState(on){
    active=on;
    document.body.classList.toggle("cleaning",on);
    $("dot").className="h-2.5 w-2.5 rounded-full "+(on?"bg-down animate-ring":"bg-muted");
    $("stateText").textContent=on?"Cleaning mode on":"Not cleaning";
    $("start").hidden=on;$("finish").hidden=!on;
  }
  function cancelHold(){clearInterval(holdT);holdT=null;holdS=0;$("hold").style.width="0"}
  function onKey(e){
    if(!active)return;
    e.preventDefault();e.stopPropagation();
    var el=els[e.code];
    if(e.type==="keydown"){
      if(el&&!e.repeat){el.classList.add("d","t");touched[e.code]=1;ripple(el);update();}
      if(e.code==="Escape"&&!holdT){
        holdS=0;
        holdT=setInterval(function(){
          holdS+=100;$("hold").style.width=Math.min(100,holdS/30)+"%";
          if(holdS>=3000)stop();
        },100);
      }
    }else{
      if(el)el.classList.remove("d");
      if(e.code==="Escape")cancelHold();
    }
  }
  function start(){
    setState(true);secs=0;$("time").textContent="0:00";
    timer=setInterval(function(){secs++;$("time").textContent=fmt(secs)},1000);
    try{
      var p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();
      if(p&&p.then){p.then(function(){if(navigator.keyboard&&navigator.keyboard.lock)return navigator.keyboard.lock()}).catch(function(){})}
    }catch(_){}
    $("finish").focus();
  }
  function stop(){
    setState(false);clearInterval(timer);cancelHold();
    Object.keys(els).forEach(function(k){els[k].classList.remove("d")});
    try{if(navigator.keyboard&&navigator.keyboard.unlock)navigator.keyboard.unlock();if(document.fullscreenElement)document.exitFullscreen()}catch(_){}
  }
  window.addEventListener("keydown",onKey,true);
  window.addEventListener("keyup",onKey,true);
  window.addEventListener("beforeunload",function(e){if(active){e.preventDefault();e.returnValue=""}});
  document.addEventListener("contextmenu",function(e){if(active)e.preventDefault()});
  $("start").addEventListener("click",start);
  $("finish").addEventListener("click",stop);
  $("reset").addEventListener("click",function(){
    touched={};Object.keys(els).forEach(function(k){els[k].classList.remove("t","d")});secs=0;$("time").textContent="0:00";update();
  });
  window.addEventListener("blur",function(){Object.keys(els).forEach(function(k){els[k].classList.remove("d")})});
})();
