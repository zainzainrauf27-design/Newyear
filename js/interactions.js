(function(){
 const config=window.LOVE_CONFIG;
 const envelope=document.getElementById("envelope"),card=document.getElementById("letter-card");
 let opening=null;
 envelope.addEventListener("click",()=>{
   if(opening)return;
   envelope.classList.add("opening");envelope.setAttribute("aria-expanded","true");
   opening=setTimeout(()=>{
     envelope.hidden=true;card.hidden=false;opening=null;
     document.getElementById("close-letter").focus({preventScroll:true});
     window.LovePages.burst();
   },500);
 });
 document.getElementById("close-letter").addEventListener("click",()=>{
   card.hidden=true;envelope.hidden=false;envelope.classList.remove("opening");
   envelope.setAttribute("aria-expanded","false");envelope.focus({preventScroll:true});
 });
 const grid=document.getElementById("promise-grid");
 config.promises.forEach((promise,i)=>{
   const b=document.createElement("button");b.className="promise";b.setAttribute("aria-pressed","false");
   function render(){
     b.replaceChildren();
     const flipped=b.getAttribute("aria-pressed")==="true";
     if(flipped){
       const title=document.createElement("strong"),text=document.createElement("span");
       title.textContent=promise.title;text.textContent=promise.text;b.append(title,text);
     }else{
       const icon=document.createElement("span"),title=document.createElement("b"),hint=document.createElement("small");
       icon.className="symbol";icon.textContent=promise.icon;title.textContent="Promise "+String(i+1).padStart(2,"0");hint.textContent="Tap to flip ♥";
       b.append(icon,title,hint);
     }
   }
   b.addEventListener("click",()=>{
     b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true"));render();
     if(b.getAttribute("aria-pressed")==="true")window.LovePages.burst();
   });
   render();grid.append(b);
 });
 document.getElementById("send-love").addEventListener("click",()=>window.LovePages.burst());
 document.getElementById("replay").addEventListener("click",()=>window.LovePages.go(0));
})();
