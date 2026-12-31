(()=>{
const lien=(t,u,p)=>{const e=document.createElement(t);if(u)e.textContent=u;p&&p.append(e);return e};
const m=lien('link',0,document.head);m.rel='manifest';m.href='/manifest.json';
if('serviceWorker' in navigator)navigator.serviceWorker.register('/firebase-messaging-sw.js').catch(console.error);
const S=[...document.querySelectorAll('section[data-n]')],jour=t=>new Date(t).toDateString();
let E={t:0,flamme:0};try{Object.assign(E,JSON.parse(localStorage.getItem('flamme')))}catch(e){}
function reviser(){const n=Date.now();if(jour(n)!==jour(E.t))E.flamme=jour(E.t)===jour(n-864e5)?E.flamme+1:1;E.t=n;try{localStorage.setItem('flamme',JSON.stringify(E))}catch(e){}document.getElementById('banniere-flamme')?.remove()}
if(E.t&&Date.now()-E.t>864e5){const b=lien('button',jour(E.t)===jour(Date.now()-864e5)?'🔥 Sauve ta flamme de '+E.flamme+' jour(s) : révise une fiche aujourd’hui !':'🔥 Ta flamme s’est éteinte. Une fiche suffit pour la rallumer.');b.id='banniere-flamme';b.style.cssText='position:sticky;top:0;z-index:50;width:100%;padding:14px;background:#ffd666;color:#14213d;border:0;font-weight:700';document.body.prepend(b);b.onclick=()=>b.remove()}
document.addEventListener('click',e=>{if(e.target.closest('section[data-n] summary,section[data-n] .opts button,section[data-n] .suivi'))reviser()},true);
const utc=d=>d.toISOString().replace(/[-:]|\.\d{3}/g,'');
function planifier(parent,titre,ancre){const b=lien('button','📅 Planifier mes rappels de révision',parent),z=lien('div',0,parent);b.onclick=()=>{z.textContent='';for(const [nom,h] of [['Dans 24 h',24],['Dans 3 jours',72]]){const d=Date.now()+h*36e5,a=lien('a','➕ '+nom+' : ajouter à Google Agenda',lien('p',0,z));a.href='https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'Réviser : '+titre,dates:utc(new Date(d))+'/'+utc(new Date(d+18e5)),details:'Ouvre ta fiche : '+location.origin+location.pathname+ancre});a.target='_blank';a.rel='noopener';a.style.color='inherit'}}}
S.forEach((s,i)=>{[...s.querySelectorAll('details:not(.full):not(.deep):not(.ans)')].forEach((d,k)=>planifier(d,d.querySelector('summary')?.textContent||s.dataset.n,'#fiche='+i+'-'+k));planifier(s,s.dataset.n,'#fiche='+i)});
function ouvrir(){const x=location.hash.match(/^#fiche=(\d+)(?:-(\d+))?$/);if(!x||!S[x[1]])return;document.body.classList.remove('accueil');const h=document.getElementById('home');if(h)h.hidden=true;document.querySelector('nav')?.children[x[1]]?.click();const d=x[2]&&S[x[1]].querySelectorAll('details:not(.full):not(.deep):not(.ans)')[x[2]];if(d){d.open=true;setTimeout(()=>d.scrollIntoView(),300)}}
ouvrir();addEventListener('hashchange',ouvrir);
})();
