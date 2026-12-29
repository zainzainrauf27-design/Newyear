(function(){
 const config=window.LOVE_CONFIG;
 function targetDate(){
   if(config.countdownTarget){
     const date=new Date(config.countdownTarget);
     if(!Number.isNaN(date.getTime()))return date;
   }
   const now=new Date();
   return new Date(now.getFullYear()+1,0,1);
 }
 const target=targetDate();
 const display=document.getElementById("countdown-display");
 const button=document.getElementById("start-countdown");
 let timer=null;
 document.getElementById("countdown-label").textContent="Midnight Countdown · "+config.year;
 function format(ms){
   const s=Math.max(0,Math.ceil(ms/1000));
   const days=Math.floor(s/86400),hours=Math.floor(s%86400/3600);
   return (days?days+"d ":"")+[hours,Math.floor(s%3600/60),s%60].map(n=>String(n).padStart(2,"0")).join(":");
 }
 const preview=document.createElement("button");
 preview.className="secondary";preview.textContent="Preview welcome ♥";preview.hidden=true;
 button.after(preview);
 function finish(){
   clearInterval(timer);timer=null;button.disabled=false;preview.hidden=true;
   display.textContent="";window.LovePages.go(1);window.LovePages.burst();
 }
 button.addEventListener("click",function(){
   if(timer)return;
   button.disabled=true;preview.hidden=false;
   function tick(){
     const left=target.getTime()-Date.now();
     if(left<=0){finish();return}
     const value=format(left);
     if(display.textContent!==value){
       display.textContent=value;display.classList.remove("tick");
       void display.offsetWidth;display.classList.add("tick");
     }
   }
   timer=setInterval(tick,250);tick();
 });
 preview.addEventListener("click",finish);
 window.LoveCountdown={target,format,stop:function(){clearInterval(timer);timer=null;button.disabled=false;preview.hidden=true;display.textContent="";}};
})();

