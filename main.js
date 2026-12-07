(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const day=86400000,now=Date.now();
const teams=[["India","IND","#1f6fe0"],["Australia","AUS","#e0b400"],["England","ENG","#c8102e"],["Pakistan","PAK","#0a7c3a"],["South Africa","RSA","#0b8a5a"],["New Zealand","NZL","#222"],["West Indies","WI","#8a1538"],["Sri Lanka","SL","#1b4fa0"]];
const fx=[[0,1,"T20","Evening","Narendra Modi Stadium, Ahmedabad"],[2,2,"ODI","Day","Lord's, London"],[4,3,"Test","Day 1","Melbourne Cricket Ground"],[6,4,"T20","Evening","Wankhede Stadium, Mumbai"],[9,5,"ODI","Day-night","Eden Park, Auckland"],[12,6,"T20","Evening","Newlands, Cape Town"]];
const pair=[[0,1],[2,3],[1,2],[0,4],[5,6],[7,3]];
const matches=fx.map((f,i)=>({a:teams[pair[i][0]],b:teams[pair[i][1]],t:new Date(new Date(now+f[0]*day).setHours(19,30,0,0)).getTime()+ (f[0]===0?day:0),fmt:f[2],slot:f[3],venue:f[4]}));
const fd=t=>new Date(t).toLocaleDateString(undefined,{day:"numeric",month:"short"});
const crest=t=>`<div class="crest" style="background:${t[2]}">${t[1]}</div>`;
$("#matchGrid").innerHTML=matches.map((m,i)=>`<button class="card rv" data-m="${i}"><span class="tag">${m.fmt}</span><div class="vs"><b>${m.a[0]}</b><i>vs</i><b>${m.b[0]}</b></div><p>${fd(m.t)} &bull; ${m.slot}<br>${m.venue}</p></button>`).join("");
$("#teamGrid").innerHTML=teams.map(t=>`<button class="card rv" data-t="${t[0]}">${crest(t)}<h3>${t[0]}</h3></button>`).join("");
const P={bat:[["Runs","Avg","SR"],[["Virat Kohli","India","13,900","58.2","93.7"],["Steve Smith","Australia","12,200","56.9","86.0"],["Joe Root","England","11,800","50.7","87.0"],["Babar Azam","Pakistan","9,600","54.5","88.5"],["Kane Williamson","New Zealand","9,300","48.1","80.5"]]],
bowl:[["Wickets","Avg","Econ"],[["Jasprit Bumrah","India","330","22.4","4.6"],["Pat Cummins","Australia","290","24.1","4.9"],["Kagiso Rabada","South Africa","300","23.0","5.0"],["Shaheen Afridi","Pakistan","280","24.8","5.2"],["Trent Boult","New Zealand","310","23.5","4.9"]]],
all:[["Runs","Wkts","Avg"],[["Ravindra Jadeja","India","6,500","320","33.1"],["Ben Stokes","England","7,000","210","35.4"],["Shakib Al Hasan","Bangladesh","11,000","600","34.0"],["Marcus Stoinis","Australia","3,900","110","30.2"],["Jason Holder","West Indies","4,700","260","28.7"]]]};
const setP=k=>{const[h,r]=P[k];["c1","c2","c3"].forEach((id,i)=>$("#"+id).textContent=h[i]);$("#pBody").innerHTML=r.map(x=>`<tr>${x.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")};setP("bat");
$$("[data-t]",$(".tabs")).forEach(b=>b.onclick=()=>{$$("button",b.parentNode).forEach(x=>x.classList.remove("on"));b.classList.add("on");setP(b.dataset.t)});
const drawS=f=>{$("#schedList").innerHTML=matches.filter(m=>f==="All"||m.fmt===f).map(m=>`<li class="rv in"><div class="d">${new Date(m.t).getDate()}<small>${new Date(m.t).toLocaleDateString(undefined,{month:"short"})}</small></div><div><b>${m.a[0]} vs ${m.b[0]}</b><p>${m.fmt} &bull; ${m.venue}</p></div></li>`).join("")||"<li>No matches for this format.</li>"};drawS("All");
$$("#fmt button").forEach(b=>b.onclick=()=>{$$("#fmt button").forEach(x=>x.classList.remove("on"));b.classList.add("on");drawS(b.dataset.f)});
const news=[["Series preview","What to watch as the next bilateral series begins","Pitch reports, key battles and squad changes to follow."],["Player form","Top order batters carrying strong momentum","A look at recent strike rates and consistency across formats."],["Rules explained","How the powerplay works in T20 cricket","A simple guide to fielding restrictions and why they matter."]];
$("#newsGrid").innerHTML=news.map(n=>`<button class="card rv" data-n="${n[1]}|${n[2]}"><span class="tag">${n[0]}</span><h3>${n[1]}</h3><p>${n[2]}</p></button>`).join("");
const guides=[["Fantasy cricket basics","How points work, what roles mean and how to pick a balanced XI."],["Picking a captain","Why captain and vice-captain choices matter and how to decide."],["Reading pitch reports","Spin, pace or batting track? Use conditions to shape your team."],["Playing responsibly","Keep it free, keep it fun and know when to take a break."]];
$("#guideGrid").innerHTML=guides.map(g=>`<button class="card rv" data-n="${g[0]}|${g[1]} Full articles are coming soon."><span class="tag">Free guide</span><h3>${g[0]}</h3><p>${g[1]}</p></button>`).join("");
const faq=[["Is PitchPulse free?","Yes. Everything on this site is free. We do not accept deposits or offer paid contests, betting or cash winnings."],["Do you offer real-money games?","No. PitchPulse is an information and free-to-play learning site only."],["Where do the stats come from?","The demo stats are samples. Replace them with data from a licensed cricket data provider before launch."],["How often is the schedule updated?","Edit the data in js/main.js, or connect a cricket data API, to keep fixtures current."],["Who can use this site?","Fantasy sports are intended for adults. Please check the laws in your region."]];
$("#faqList").innerHTML=faq.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");
// dialog
const dlg=$("#dlg"),show=(t,p)=>{$("#dT").textContent=t;$("#dP").textContent=p;dlg.showModal?dlg.showModal():alert(t+"\n"+p)};
$("#dX").onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
document.addEventListener("click",e=>{const c=e.target.closest("[data-m],[data-n]:not(.tabs button),[data-t].card");if(!c)return;
 if(c.dataset.m){const m=matches[c.dataset.m];show(`${m.a[0]} vs ${m.b[0]}`,`${m.fmt} at ${m.venue}, ${fd(m.t)}. Preview: check pitch and weather, and compare recent form before building your free fantasy XI.`)}
 else if(c.dataset.n){const[a,b]=c.dataset.n.split("|");show(a,b)}
 else if(c.dataset.t)show(c.dataset.t,`${c.dataset.t} are a popular side with a loyal fanbase. Team pages with squads and results are coming soon.`)});
// menu
const nav=$("#nav"),bg=$("#burger"),sc=$("#scrim");
const tog=o=>{nav.classList.toggle("open",o);sc.classList.toggle("on",o);bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""};
bg.onclick=()=>tog(!nav.classList.contains("open"));sc.onclick=()=>tog(false);$$("a",nav).forEach(a=>a.onclick=()=>tog(false));
document.addEventListener("keydown",e=>e.key==="Escape"&&tog(false));
// active link
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("a",nav).forEach(a=>a.classList.toggle("act",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section").forEach(s=>io.observe(s));
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{threshold:.1});$$(".rv").forEach(x=>rv.observe(x));
// countdown
const nx=matches.map(m=>m.t).sort((a,b)=>a-b)[0],nm=matches.find(m=>m.t===nx);$("#nextName").textContent=`${nm.a[0]} vs ${nm.b[0]}`;
const tick=()=>{let d=Math.max(0,nx-Date.now()),h=Math.floor(d/36e5),m=Math.floor(d%36e5/6e4),s=Math.floor(d%6e4/1e3);$("#count").textContent=`${String(h).padStart(2,0)}h ${String(m).padStart(2,0)}m ${String(s).padStart(2,0)}s`};tick();setInterval(tick,1000);
// contact (opens email app; swap for a form service later)
$("#cform").onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.name.value.trim()||!/\S+@\S+\.\S+/.test(f.email.value)||!f.msg.value.trim()){$("#fmsg").textContent="Please fill in your name, a valid email and a message.";return}
 location.href=`mailto:hello@example.com?subject=${encodeURIComponent("Message from "+f.name.value)}&body=${encodeURIComponent(f.msg.value+"\n\n"+f.email.value)}`;$("#fmsg").textContent="Opening your email app. Thank you!"};
const reg=$("#reg");$("#regBtn").onclick=()=>reg.showModal?reg.showModal():location.hash="#contact";$("#rX").onclick=()=>reg.close();reg.onclick=e=>{if(e.target===reg)reg.close()};
$("#rform").onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.name.value.trim()||!/\S+@\S+\.\S+/.test(f.email.value)){$("#rmsg").textContent="Enter your name and a valid email.";return}
 location.href=`mailto:hello@example.com?subject=${encodeURIComponent("Free registration")}&body=${encodeURIComponent("Name: "+f.name.value+"\nEmail: "+f.email.value)}`;$("#rmsg").textContent="Opening your email app to confirm. Thank you!"};
$("#yr").textContent=new Date().getFullYear();
})();
