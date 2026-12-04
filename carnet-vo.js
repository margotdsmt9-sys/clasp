// ===== Carnet de vocabulaire : enregistré dans le navigateur de l'élève (localStorage) =====
const CARNET = {
  cle: 'englishFacile.carnet',
  lire(){ try{ return JSON.parse(localStorage.getItem(this.cle)) || []; }catch(e){ return []; } },
  ecrire(liste){ try{ localStorage.setItem(this.cle, JSON.stringify(liste)); }catch(e){} },
  a(mot){ return this.lire().some(x=>x.mot.toLowerCase()===mot.toLowerCase()); },
  ajouter(entree){
    const l=this.lire(), i=l.findIndex(x=>x.mot.toLowerCase()===entree.mot.toLowerCase());
    if(i>=0){ l[i]={...l[i],...entree}; } else { l.unshift({...entree, date:Date.now()}); }
    this.ecrire(l);
  },
  retirer(mot){ this.ecrire(this.lire().filter(x=>x.mot.toLowerCase()!==mot.toLowerCase())); },
  modifier(mot, champs){ const l=this.lire(); const e=l.find(x=>x.mot.toLowerCase()===mot.toLowerCase()); if(e){Object.assign(e,champs); this.ecrire(l);} }
};
