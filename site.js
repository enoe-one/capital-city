/* RÉGLAGES : modifie seulement ce bloc */
const CAPITAL={ip:"survie-des-gens-chill.serv-mc.fr",version:"Java 26.2",discord:"https://discord.gg/kkYPnM22hJ",empireUrl:"https://enoe-one.github.io/the_law/" /* adresse du site The Law plus tard */};
document.querySelectorAll("[data-ip]").forEach(e=>e.textContent=CAPITAL.ip);
document.querySelectorAll("[data-version]").forEach(e=>e.textContent=CAPITAL.version);
document.querySelectorAll("[data-discord]").forEach(e=>e.href=CAPITAL.discord);
document.querySelectorAll("[data-empire]").forEach(e=>{if(CAPITAL.empireUrl){e.href=CAPITAL.empireUrl}else{e.setAttribute("aria-disabled","true");e.removeAttribute("href");e.textContent="Site de The Law : bientôt"}});
document.querySelectorAll("[data-copier-ip]").forEach(b=>b.addEventListener("click",()=>{
  const ok=()=>{const t=b.textContent;b.textContent="Adresse copiée";b.dataset.etat="copie";setTimeout(()=>{b.textContent=t;delete b.dataset.etat},2000)};
  navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(CAPITAL.ip).then(ok,()=>prompt("Copie l’adresse :",CAPITAL.ip)):prompt("Copie l’adresse :",CAPITAL.ip)}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
/* braises qui montent dans l'en-tête de l'accueil */
(function(){const z=document.querySelector(".zone-heros");if(!z||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const c=document.createElement("canvas");c.className="braises";c.setAttribute("aria-hidden","true");z.prepend(c);const x=c.getContext("2d");let W,H,P=[];
function size(){W=c.width=z.clientWidth;H=c.height=z.clientHeight}size();addEventListener("resize",size);
function neuf(r){return{x:Math.random()*W,y:r?Math.random()*H:H+10,r:Math.random()*1.8+.4,v:Math.random()*.5+.2,d:Math.random()*6.28,a:Math.random()*.6+.3}}
for(let i=0;i<55;i++)P.push(neuf(true));
(function boucle(){x.clearRect(0,0,W,H);P.forEach((p,i)=>{p.y-=p.v;p.d+=.01;p.x+=Math.sin(p.d)*.3;if(p.y<-10)P[i]=neuf(false);x.beginPath();x.fillStyle="rgba(255,"+(150+Math.random()*60|0)+",60,"+(p.a*Math.max(p.y/H,0))+")";x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(boucle)})()})();
