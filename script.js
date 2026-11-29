const SETTINGS = {
  name: "Pakhiiii",
  heroMessage: "May today bring you the same happiness and warmth that you bring to the people around you.",
  birthdayWish: "হ্যাপি বার্থডে পাখি আমার লাইফ এর সবচেয়ে  স্পেশাল মানুষ এখন তুমি। আজকে এই দিনটি তোমার জন্য একটা আনন্দময় দিন হক আর তোমার আগামী দিনগুলো কাটুক সুন্দর এবং সুখী হোক তোমার আগামী দিন গুলো আজকের এইদিনে তুমি পৃথিবীতে না এলে তোমার মতো মানুষ এর সাথে আমার পরিচয় হতো না আমি খুবই খুশি তোমার মতো একটি মানুষ এর সাথে পরিচয় হয়ে আর হ্যা সত্যি একটা কথা হচ্ছে তোমার মতো করে কেও আমকে বুঝতে পারে নাই পাখি আমার এত রাগ অভিযোগ অভিমান সহ্য করে এতধুর পর্যন্ত আসার জন্য ধন্যবাদ।",
  letter: `Dear Someone Special,

I hope you know how much light you bring into the world just by being yourself. Today is a reminder to celebrate everything that makes you wonderfully you.

May this next chapter be gentle with your heart, generous with its surprises, and full of reasons to smile.

Happy Birthday, with all my special person (Pakhiiiii) ♡`
};
document.querySelectorAll("[data-name]").forEach(el=>el.textContent=SETTINGS.name);
document.getElementById("heroMessage").textContent=SETTINGS.heroMessage;
document.getElementById("wishText").textContent=SETTINGS.birthdayWish;
document.getElementById("letterText").textContent=SETTINGS.letter.replace("Someone Special",SETTINGS.name);

const welcome=document.getElementById("welcome"),site=document.getElementById("site"),music=document.getElementById("music"),musicBtn=document.getElementById("musicBtn");
document.getElementById("open").addEventListener("click",async()=>{
  welcome.classList.add("fade");setTimeout(()=>{welcome.classList.add("hidden");site.classList.remove("hidden");window.scrollTo(0,0)},500);
  confetti(100);hearts(20);
  try{await music.play();musicBtn.classList.add("on");document.getElementById("musicText").textContent="Playing"}catch(e){/* Tap Music if autoplay is blocked. */}
});
musicBtn.addEventListener("click",async()=>{
  if(music.paused){try{await music.play();musicBtn.classList.add("on");document.getElementById("musicText").textContent="Playing"}catch(e){alert("Add music/birthday-music.mp3 first, then tap Music again.")}}
  else{music.pause();musicBtn.classList.remove("on");document.getElementById("musicText").textContent="Music"}
});
function hearts(n=12){const chars=["♡","♥","💕","✿","✨"];for(let i=0;i<n;i++){let x=document.createElement("span");x.className="heart-float";x.textContent=chars[Math.random()*chars.length|0];x.style.left=Math.random()*100+"vw";x.style.color=["#ed79a2","#d95e8b","#f3a4bf"][i%3];x.style.fontSize=16+Math.random()*24+"px";x.style.setProperty("--dur",4+Math.random()*4+"s");x.style.setProperty("--drift",Math.random()*120-60+"px");document.body.append(x);setTimeout(()=>x.remove(),8500)}}
function confetti(n=70){const layer=document.getElementById("confetti"),colors=["#f28bad","#f8c2d4","#d95e8b","#f4d58a","#fff"];for(let i=0;i<n;i++){let p=document.createElement("i");p.className="confetti-piece";p.style.left=Math.random()*100+"vw";p.style.background=colors[i%colors.length];p.style.borderRadius=Math.random()>.5?"50%":"2px";p.style.setProperty("--fall",2+Math.random()*3+"s");p.style.setProperty("--side",Math.random()*180-90+"px");layer.append(p);setTimeout(()=>p.remove(),5500)}}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
let blown=false;document.getElementById("cake").addEventListener("click",()=>{if(blown)return;blown=true;document.getElementById("cake").classList.add("blown");document.getElementById("cakeMessage").textContent="Your wish has been sent to the universe. ✨";confetti(60);hearts(22)});
const envelope=document.getElementById("envelope"),letterBtn=document.getElementById("letterBtn");
letterBtn.addEventListener("click",()=>{let open=envelope.classList.toggle("open");letterBtn.textContent=open?"Close your letter ♡":"Open your letter 💌";if(open){hearts(12);setTimeout(()=>envelope.scrollIntoView({behavior:"smooth",block:"center"}),250)}});
document.getElementById("replay").addEventListener("click",()=>{envelope.classList.remove("open");letterBtn.textContent="Open your letter 💌";blown=false;document.getElementById("cake").classList.remove("blown");document.getElementById("cakeMessage").textContent="Make a wish… ✨";welcome.classList.remove("hidden","fade");site.classList.add("hidden");window.scrollTo({top:0,behavior:"smooth"});confetti(45)});
for(let i=0;i<24;i++){let s=document.createElement("span");s.className="spark";s.textContent=i%3===0?"✧":"·";s.style.left=Math.random()*100+"%";s.style.top=Math.random()*100+"%";s.style.fontSize=12+Math.random()*18+"px";s.style.animationDelay=Math.random()*3+"s";document.getElementById("sparkles").append(s)}