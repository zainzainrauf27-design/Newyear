(function(){
 const songs=window.LOVE_CONFIG.songs;
 const audio=document.getElementById("audio"), play=document.getElementById("play");
 const progress=document.getElementById("progress"), status=document.getElementById("audio-status");
 const deck=document.querySelector(".deck"), list=document.getElementById("track-list");
 let index=0, loaded=false, attempted=false;
 function time(n){
   if(!Number.isFinite(n)||n<0)return "0:00";
   return Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");
 }
 function render(){
   const song=songs[index];
   document.getElementById("track-title").textContent=song.title;
   document.getElementById("track-artist").textContent=song.artist;
   const note=document.getElementById("track-note");
   note.replaceChildren();
   const quote=document.createElement("p"), reason=document.createElement("p");
   quote.textContent="“"+song.note+"”";reason.textContent="Why I picked this: "+song.reason;
   note.append(quote,reason);
   Array.from(list.children).forEach((el,i)=>el.setAttribute("aria-pressed",String(i===index)));
 }
 function select(i,shouldPlay){
   index=(i+songs.length)%songs.length;
   audio.pause();loaded=false;attempted=false;
   audio.removeAttribute("src");audio.load();
   progress.value=0;progress.disabled=true;
   document.getElementById("elapsed").textContent="0:00";
   document.getElementById("duration").textContent="0:00";
   status.textContent="";render();
   if(shouldPlay)start();
 }
 function start(){
   status.textContent="";
   if(!songs[index].available){status.textContent="Add your file and enable it in config.js: "+songs[index].file;return;}
   if(!attempted){
     attempted=true;audio.src=songs[index].file;
   }
   const promise=audio.play();
   if(promise)promise.catch(function(){
     status.textContent="Audio unavailable. Add your file at "+songs[index].file;
     updatePlay();
   });
 }
 function updatePlay(){
   const playing=!audio.paused;
   play.textContent=playing?"Ⅱ Pause":"▶ Play";
   deck.classList.toggle("playing",playing);
 }
 songs.forEach(function(song,i){
   const b=document.createElement("button");b.className="track";b.type="button";
   const num=document.createElement("span");num.className="track-num";num.textContent=i+1;
   const info=document.createElement("span"), title=document.createElement("b"), artist=document.createElement("small");
   title.textContent=song.title;artist.textContent=song.artist;info.append(title,artist);
   const tag=document.createElement("span");tag.className="tag";tag.textContent=song.tag;
   b.append(num,info,tag);b.addEventListener("click",()=>select(i,true));list.append(b);
 });
 play.addEventListener("click",()=>{if(audio.paused)start();else audio.pause()});
 document.getElementById("previous").addEventListener("click",()=>select(index-1,!audio.paused));
 document.getElementById("next").addEventListener("click",()=>select(index+1,!audio.paused));
 audio.addEventListener("loadedmetadata",()=>{
   loaded=Number.isFinite(audio.duration)&&audio.duration>0;
   progress.disabled=!loaded;
   document.getElementById("duration").textContent=time(audio.duration);
 });
 audio.addEventListener("timeupdate",()=>{
   document.getElementById("elapsed").textContent=time(audio.currentTime);
   if(loaded)progress.value=audio.currentTime/audio.duration*100;
 });
 progress.addEventListener("input",()=>{if(loaded)audio.currentTime=Number(progress.value)/100*audio.duration});
 audio.addEventListener("play",updatePlay);audio.addEventListener("pause",updatePlay);
 audio.addEventListener("ended",()=>select(index+1,true));
 audio.addEventListener("error",()=>{
   status.textContent="Audio unavailable. Add your file at "+songs[index].file;
   updatePlay();
 });
 window.LoveMusic={pause:()=>audio.pause()};
 render();
})();

