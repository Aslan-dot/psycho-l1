(()=>{
const s=document.querySelector('section[data-n="Psychologie générale"]');if(!s)return;
const st=document.createElement('style');st.textContent='.schema{border-radius:24px;padding:14px;margin:14px 0;background:var(--card);border:2px solid var(--acc)}.schema svg{width:100%;fill:currentColor;font-size:13px;text-anchor:middle}.fl{stroke:var(--acc);stroke-width:3;stroke-dasharray:6;animation:coule 1s linear infinite;fill:none}@keyframes coule{to{stroke-dashoffset:-12}}.flot{animation:flot 3s ease-in-out infinite alternate}@keyframes flot{to{transform:translateY(6px)}}';document.head.append(st);
const carte=(titre,svg,texte)=>{const d=document.createElement('div');d.className='schema';d.innerHTML='<b>💡 Concept clé : '+titre+'</b><svg viewBox="0 0 320 130" role="img" aria-label="'+titre+'">'+svg+'</svg><div>'+texte+'</div>';s.append(d)};
const t=(x,y,m)=>'<text x="'+x+'" y="'+y+'">'+m+'</text>',f=d=>'<path class="fl" d="'+d+'"/>';
carte('Pavlov',t(55,35,'🔔 Son (neutre)')+t(55,100,'🍖 Nourriture')+f('M110 35L205 62')+f('M110 95L205 68')+t(260,70,'💧 Salivation'),'Après des associations répétées, le son seul déclenche la salivation.');
carte('La mémoire (Atkinson et Shiffrin)',t(50,70,'👁️ Sensorielle')+f('M100 66H122')+t(165,70,'⏳ Court terme')+f('M208 66H230')+t(275,70,'📚 Long terme')+f('M275 85Q220 125 170 85')+t(222,122,'récupération'),'L’attention fait passer au court terme, la répétition et le sens aident à stocker durablement.');
carte('L’iceberg (image souvent utilisée pour Freud)','<g class="flot"><path d="M160 8L195 50H125Z M125 50H195L250 118H70Z" fill="#7fb0ff55"/>'+t(160,42,'Conscient')+t(160,70,'Préconscient')+t(160,102,'Inconscient')+'</g>'+f('M20 50H300'),'La plus grande partie de la vie psychique serait cachée sous la surface.');
})();
