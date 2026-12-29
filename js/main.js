(function(){
 const config=window.LOVE_CONFIG;
 const pages=Array.from(document.querySelectorAll(".page"));
 const dots=document.getElementById("page-dots");
 const labels=["Countdown","Greeting","Songs","Memories","Letter","Promises"];
 let current=0;
 document.querySelectorAll("[data-name]").forEach(el=>el.textContent=config.name);
 document.getElementById("couple-caption").textContent=config.coupleCaption;
 document.getElementById("greeting-message").textContent=config.greeting;
 document.getElementById("letter-title").textContent=config.letterTitle;
 document.getElementById("signature").textContent=config.signature;
 config.letter.forEach(line=>{
   const p=document.createElement("p");p.textContent=line;document.getElementById("letter-body").append(p);
 });
 document.getElementById("promise-intro").textContent=config.promiseIntro;
 document.getElementById("wish-text").textContent=config.wish;
 const sky=document.querySelector(".sky");
 for(let i=0;i<46;i++){
   const s=document.createElement("span");s.textContent=i%4===0?"♥":"·";
   s.style.left=((i*37+7)%100)+"%";s.style.top=((i*61+11)%100)+"%";
   s.style.fontSize=(8+i%9)+"px";sky.append(s);
 }
 function go(index){
   if(index<0||index>=pages.length||index===current)return;
   if(current===0)window.LoveCountdown.stop();
 pages[current].hidden=true;pages[current].classList.remove("active");
   if(current===2&&window.LoveMusic)window.LoveMusic.pause();
   current=index;pages[current].hidden=false;pages[current].classList.add("active");
   Array.from(dots.children).forEach((b,i)=>{
     if(i===current)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
   });
   document.getElementById("prev-page").disabled=current===0;
   document.getElementById("next-page").disabled=current===pages.length-1;
   window.scrollTo({top:0,behavior:"instant"});
 }
 let burstTimer;
 function burst(){
   if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const box=document.getElementById("confetti");box.replaceChildren();
   for(let i=0;i<44;i++){
     const piece=document.createElement("i");piece.style.left=((i*37+3)%100)+"%";
     piece.style.background=["#f6b4cd","#f8d9e6","#ad5479","#fff0f4"][i%4];
     piece.style.animationDelay=(i%9)*.055+"s";box.append(piece);
   }
   clearTimeout(burstTimer);burstTimer=setTimeout(()=>box.replaceChildren(),2800);
 }
 labels.forEach((label,i)=>{
   const b=document.createElement("button");b.setAttribute("aria-label","Go to "+label);
   if(i===0)b.setAttribute("aria-current","page");
   b.addEventListener("click",()=>go(i));dots.append(b);
 });
 document.getElementById("prev-page").disabled=true;
 document.getElementById("prev-page").addEventListener("click",()=>go(current-1));
 document.getElementById("next-page").addEventListener("click",()=>go(current+1));
 document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(Number(b.dataset.go))));
 document.addEventListener("keydown",e=>{
   if(document.querySelector("dialog[open]")||/INPUT|BUTTON|TEXTAREA/.test(e.target.tagName))return;
   if(e.key==="ArrowRight")go(current+1);
   if(e.key==="ArrowLeft")go(current-1);
 });
 window.LovePages={go,burst};
})();



