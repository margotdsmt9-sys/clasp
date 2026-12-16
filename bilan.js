// ===== Bilan de l'élève : à imprimer ou à envoyer au professeur sous forme de code =====
// bilan.html → bilan de l'élève sur cet appareil ; bilan.html#code=… → lecture d'un bilan reçu (côté professeur, depuis prof.html, page non liée sur le site)
(function(){
  const z = document.getElementById('bilan'); if(!z) return;
  const echap = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // Empreinte de contrôle : un code modifié à la main est repéré à la lecture
  const empreinte = t => { let h=2166136261; for(const c of 'clasp·missD·'+t){ h^=c.charCodeAt(0); h=Math.imul(h,16777619)>>>0; } return h.toString(36); };
  const encBrut = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const enc = o => { const b=encBrut(o); return b+'.'+empreinte(b); };
  const verifier = s => { s=s.trim(); const i=s.lastIndexOf('.'); if(i<0) return {b:s, ok:null}; const b=s.slice(0,i); return {b, ok: empreinte(b)===s.slice(i+1)}; };
  const dec = s => JSON.parse(decodeURIComponent(escape(atob(s.trim().replace(/-/g,'+').replace(/_/g,'/')))));
  const themes = [];
  Object.keys(COURS).forEach(k=>themesTries(k).forEach(([t])=>themes.push([k,t])));
  const nomTh = (k,t) => (COURS[k]&&COURS[k][t]) ? COURS[k][t].titre : `${k}-${t}`;

  // Rassemble les données de cet appareil
  function collecter(){
    const r = { n: lireLS('clasp-eleve-nom')||'', c: lireLS('clasp-eleve-classe')||'', d: new Date().toISOString().slice(0,10), t:{} };
    let jours=[]; try{ jours=JSON.parse(lireLS('clasp-jours'))||[]; }catch(e){}
    r.j = jours.length;
    themes.forEach(([k,t])=>{
      const T=COURS[k][t], p=progression(k,t);
      const q={}; Object.keys(T.quiz||{}).forEach(n=>{ const s=lireLS(`clasp-quiz-${k}-${t}-${n}`); if(s!==null) q[n]=+s; });
      const docs=(T.documents||[]).filter(d=>d.etude);
      const v=docs.filter(d=>lireLS(`clasp-vu-${k}-${t}-${d.etude}`)==='1').map(d=>d.etude);
      const red=docs.filter(d=>(lireLS(`clasp-redac-${k}-${t}-${d.etude}`)||'').trim().length>20).map(d=>d.etude);
      let m=0; try{ const L=JSON.parse(lireLS(`clasp-leitner-${k}-${t}`))||{}; m=Object.values(L).filter(x=>x.b>=4).length; }catch(e){}
      let it=null; try{ const x=JSON.parse(lireLS(`clasp-interro-${k}-${t}`)); if(x) it=x.s; }catch(e){}
      if(p.fait || Object.keys(q).length || m || it!==null) r.t[k+'-'+t]={p:p.pct, q, v, r:red, m, i:it};
    });
    return r;
  }

  // Affiche un bilan (le sien ou celui reçu par code)
  function rendu(r, prof){
    const lignes = Object.entries(r.t).map(([kt,x])=>{
      const [k,t]=kt.split('-'), T=COURS[k]&&COURS[k][t], docs=T?(T.documents||[]).filter(d=>d.etude):[];
      const qz=Object.entries(x.q||{}).map(([n,s])=>`<span class="bl-quiz ${s>=60?'ok':''}">${echap(n)} : <strong>${s} %</strong></span>`).join(' ') || '<span class="bl-vide">aucun quiz</span>';
      const dc=docs.length?docs.map((d,i)=>`<span class="bl-doc ${x.v.includes(d.etude)?'ok':''}" title="${echap(d.titre)}">${x.v.includes(d.etude)?'✓':'·'} Doc ${i+1}${(x.r||[]).includes(d.etude)?' ✍️':''}</span>`).join(' '):'';
      return `<tr><td><strong>${echap(nomTh(k,t))}</strong><br><small>${NIVEAUX[k]?NIVEAUX[k].nom:k}</small></td>
        <td><span class="prog"><span class="prog-barre"><span style="width:${x.p}%"></span></span><span class="prog-txt">${x.p} %</span></span></td>
        <td>${dc}</td><td>${qz}</td><td>${x.i!=null&&x.i!==undefined?`<strong>${x.i}/20</strong>`:'<span class="bl-vide">—</span>'}</td><td>${x.m||0}</td></tr>`; }).join('');
    return `<div class="regle bl-fiche">
      <h2>📋 Bilan de ${echap(r.n||'(prénom ?)')} ${r.c?`· ${echap(r.c)}`:''}</h2>
      <p class="bl-meta">Bilan du ${new Date(r.d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})} · ${r.j||0} jour${(r.j||0)>1?'s':''} de travail sur Clasp</p>
      ${lignes?`<div class="bl-table"><table><thead><tr><th>Thème</th><th>Progression</th><th>Documents étudiés</th><th>Quiz (meilleur score)</th><th>Interro</th><th>Mots maîtrisés</th></tr></thead><tbody>${lignes}</tbody></table></div>
      <p class="bl-legende">✓ = document étudié · ✍️ = rédaction écrite · « mots maîtrisés » = mots bien révisés plusieurs fois de suite dans « Révisions du jour ».</p>`
      :`<p>${prof?'Ce bilan est vide.':'Tu n\'as pas encore commencé de thème sur cet appareil. Lance-toi !'}</p>`}
    </div>`;
  }

  const m = location.hash.match(/code=([^&]+)/);
  if(m){ // Côté professeur
    let r, v; try{ v=verifier(decodeURIComponent(m[1])); r=dec(v.b); }catch(e){}
    const alerte = !r ? '' : v.ok===false ? `<p class="bl-alerte">⚠️ <strong>Attention : ce code a été modifié</strong> après avoir été créé par Clasp. Les résultats affichés ne sont pas fiables.</p>` : v.ok===null ? `<p class="bl-alerte bl-ancien">ℹ️ Code créé avant le contrôle anti-modification : il ne peut pas être vérifié.</p>` : `<p class="bl-verifie">✅ Code vérifié : il n'a pas été modifié.</p>`;
    z.innerHTML = `<h1>📋 Bilan reçu</h1>` + (r ? alerte+rendu(r,true)+`<p class="bl-actions"><button class="btn" onclick="print()">🖨️ Imprimer</button> <a class="btn btn-clair" href="prof.html">Lire un autre code</a></p>`
      : `<p class="astuce">Ce code n'est pas valide. Vérifie qu'il a été copié en entier.</p>`);
    return;
  }
  // Côté élève
  z.innerHTML = `<h1>📋 Mon bilan</h1>
    <p>Ton bilan résume ce que tu as fait sur Clasp <strong>sur cet appareil</strong>. Tu peux l'imprimer, ou envoyer le code à ton professeur (par Pronote ou l'ENT).</p>
    <div class="regle bl-ident"><label>Prénom <input id="bl-nom" maxlength="30" autocomplete="off"></label><label>Classe <input id="bl-classe" maxlength="10" placeholder="ex. 3e B" autocomplete="off"></label>
      <p class="bl-legende">🔒 Seuls ton prénom et ta classe sont demandés. Rien n'est envoyé sur Internet : tout reste sur ton appareil.</p></div>
    <div id="bl-rendu"></div>
    <div class="regle bl-envoi"><h2>📨 Envoyer mon bilan</h2>
      <p>Copie ce code et colle-le dans un message Pronote ou ENT à ton professeur :</p>
      <textarea id="bl-code" rows="3" readonly></textarea>
      <p class="bl-actions"><button class="btn" id="bl-copier">📋 Copier le code</button> <button class="btn btn-clair" onclick="print()">🖨️ Imprimer mon bilan</button> <span id="bl-ok"></span></p></div>`;
  const nom=document.getElementById('bl-nom'), cl=document.getElementById('bl-classe');
  nom.value=lireLS('clasp-eleve-nom')||''; cl.value=lireLS('clasp-eleve-classe')||'';
  const maj=()=>{ ecrireLS('clasp-eleve-nom',nom.value.trim()); ecrireLS('clasp-eleve-classe',cl.value.trim());
    const r=collecter(); document.getElementById('bl-rendu').innerHTML=rendu(r,false); document.getElementById('bl-code').value=enc(r); };
  nom.oninput=maj; cl.oninput=maj; maj();
  document.getElementById('bl-copier').onclick=()=>{ const t=document.getElementById('bl-code'); t.select(); (navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.resolve(document.execCommand('copy'))).then(()=>document.getElementById('bl-ok').textContent='✅ Code copié !'); };
})();
