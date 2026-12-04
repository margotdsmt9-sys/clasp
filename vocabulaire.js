// Vocabulaire du niveau choisi : les mots sont dans data.js
const VOC = COURS[NIV][TH].vocab;
const themesEl=document.getElementById('themes'), motsEl=document.getElementById('mots');
function afficher(theme){
  themesEl.querySelectorAll('button').forEach(b=>b.classList.toggle('actif',b.textContent===theme));
  motsEl.innerHTML='';
  VOC[theme].forEach(([en,fr])=>{
    const d=document.createElement('div'); d.className='mot'; d.style.animationDelay=(motsEl.children.length*0.03)+'s';
    d.innerHTML=`<div class="mot-inner"><div class="face recto">${en}<button class="ecouter" title="Écouter" aria-label="Écouter">🔊</button></div><div class="face verso">${fr}</div></div>`;
    d.addEventListener('click',()=>d.classList.toggle('retourne'));
    d.querySelector('.ecouter').addEventListener('click',e=>{e.stopPropagation();parler(en.replace(/\s*\/.*$/,''));});
    motsEl.appendChild(d);
  });
}
Object.keys(VOC).forEach(t=>{
  const b=document.createElement('button'); b.textContent=t; b.onclick=()=>afficher(t); themesEl.appendChild(b);
});
afficher(Object.keys(VOC)[0]);
