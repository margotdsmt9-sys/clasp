// ===== Carnet d'erreurs : chaque erreur (quiz, exercices, interro) est gardée et reproposée en révision =====
// Stockage : clasp-erreurs = [{id, niv, th, type:'qcm'|'trou'|'mot', q, c, r, e, a, n (nb d'erreurs), s (réussites d'affilée), d (date)}]
// Une erreur disparaît quand elle est réussie 2 fois de suite.
const ERREURS = {
  cle: 'clasp-erreurs',
  lire(){ try{ return JSON.parse(lireLS(this.cle)) || []; }catch(e){ return []; } },
  ecrire(l){ ecrireLS(this.cle, JSON.stringify(l.slice(-300))); },
  id(o){ return (o.type||'')+'|'+(o.niv||'')+'-'+(o.th||'')+'|'+String(o.q||'').slice(0,120); },
  noter(o){ const l=this.lire(), id=this.id(o), x=l.find(e=>e.id===id), d=new Date().toISOString().slice(0,10);
    if(x){ x.n=(x.n||1)+1; x.s=0; x.d=d; } else l.push(Object.assign({}, o, {id, n:1, s:0, d}));
    this.ecrire(l); },
  reussir(o){ const l=this.lire(), id=typeof o==='string'?o:this.id(o), x=l.find(e=>e.id===id); if(!x) return;
    x.s=(x.s||0)+1; this.ecrire(x.s>=2 ? l.filter(e=>e.id!==id) : l); },
  nombre(){ return this.lire().length; }
};
