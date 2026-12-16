// ===== Code de sauvegarde : retrouver toute sa progression sur un autre appareil =====
// Rassemble toutes les données Clasp (clasp-… et le carnet), les compresse et les transforme en code.
(function(){
  const z = document.getElementById('sauvegarde'); if(!z) return;
  const garder = k => k && (k.startsWith('clasp-') || k === 'englishFacile.carnet');
  const b64 = u8 => { let s=''; for(let i=0;i<u8.length;i+=0x8000) s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
  const deb64 = s => { s=s.replace(/\s+/g,'').replace(/-/g,'+').replace(/_/g,'/'); const b=atob(s); return Uint8Array.from(b,c=>c.charCodeAt(0)); };
  async function flux(u8, Classe){ const r = new Blob([u8]).stream().pipeThrough(new Classe('deflate-raw')); return new Uint8Array(await new Response(r).arrayBuffer()); }
  async function exporter(){
    const d = {}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(garder(k)) d[k]=localStorage.getItem(k); }
    const brut = new TextEncoder().encode(JSON.stringify(d));
    const u8 = window.CompressionStream ? await flux(brut, CompressionStream) : brut;
    return (window.CompressionStream?'Z':'J') + b64(u8);
  }
  async function importer(code){
    code = code.trim(); const mode = code[0], u8 = deb64(code.slice(1));
    const brut = mode==='Z' ? await flux(u8, DecompressionStream) : u8;
    const d = JSON.parse(new TextDecoder().decode(brut)); let n=0;
    Object.entries(d).forEach(([k,v])=>{ if(garder(k)){ localStorage.setItem(k,v); n++; } });
    return n;
  }
  z.innerHTML = `<div class="regle sv-bloc">
    <h2>💾 Changer d'appareil</h2>
    <p>Ta progression est enregistrée <strong>sur cet appareil seulement</strong>. Pour la retrouver ailleurs (ordinateur de la maison, tablette, CDI…), crée ton code de sauvegarde ici, puis colle-le sur l'autre appareil.</p>
    <div class="sv-col"><div><h3>1. Sur cet appareil</h3>
      <button class="btn" id="sv-creer" type="button">🔑 Créer mon code de sauvegarde</button>
      <textarea id="sv-code" rows="4" readonly placeholder="Ton code apparaîtra ici…"></textarea>
      <p class="sv-btns"><button class="btn btn-clair" id="sv-copier" type="button" disabled>📋 Copier</button> <button class="btn btn-clair" id="sv-fichier" type="button" disabled>⬇️ Télécharger le code</button></p>
      <p class="sv-aide">Garde-le précieusement, par exemple en te l'envoyant sur ta messagerie Pronote ou ÉcoleDirecte.</p></div>
    <div><h3>2. Sur l'autre appareil</h3>
      <textarea id="sv-coller" rows="4" placeholder="Colle ton code ici…"></textarea>
      <button class="btn" id="sv-restaurer" type="button">♻️ Récupérer ma progression</button>
      <p class="sv-msg" id="sv-msg" role="status"></p></div></div></div>`;
  const code = z.querySelector('#sv-code'), msg = z.querySelector('#sv-msg');
  if(location.hash==='#sauvegarde') setTimeout(()=>{ z.scrollIntoView({behavior:'smooth',block:'start'}); z.querySelector('#sv-coller').focus({preventScroll:true}); }, 300);
  z.querySelector('#sv-creer').onclick = async () => { code.value = await exporter(); z.querySelector('#sv-copier').disabled = z.querySelector('#sv-fichier').disabled = false; code.select(); };
  z.querySelector('#sv-copier').onclick = async () => { try{ await navigator.clipboard.writeText(code.value); }catch(e){ code.select(); document.execCommand('copy'); } z.querySelector('#sv-copier').textContent='✅ Copié !'; };
  z.querySelector('#sv-fichier').onclick = () => { const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([code.value],{type:'text/plain'})); a.download=`clasp-sauvegarde-${(lireLS('clasp-eleve-nom')||'eleve').replace(/\s+/g,'-')}-${new Date().toISOString().slice(0,10)}.txt`; a.click(); };
  z.querySelector('#sv-restaurer').onclick = async () => {
    const v = z.querySelector('#sv-coller').value; if(!v.trim()){ msg.textContent='Colle d\'abord ton code.'; return; }
    try{ const n = await importer(v); msg.className='sv-msg ok'; msg.textContent=`✅ Progression récupérée (${n} éléments). La page va se recharger.`; setTimeout(()=>location.reload(),1500); }
    catch(e){ msg.className='sv-msg ko'; msg.textContent='❌ Ce code ne fonctionne pas. Vérifie que tu l\'as copié en entier.'; }
  };
})();
