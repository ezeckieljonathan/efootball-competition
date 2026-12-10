'use strict';
const $=s=>document.querySelector(s);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const rounds=['Huitièmes de finale','Quarts de finale','Demi-finales','Petite finale','Finale'];
const validScore=m=>Number.isInteger(m.homeScore)&&m.homeScore>=0&&Number.isInteger(m.awayScore)&&m.awayScore>=0;
const empty=t=>el('p',t,'empty');
let data={players:[],matches:[]};
const menu=$('#menu');menu.addEventListener('click',()=>{const open=$('#navlinks').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});$('#navlinks').addEventListener('click',e=>{if(e.target.closest('a')){$('#navlinks').classList.remove('open');menu.setAttribute('aria-expanded','false');}});
function name(id){return data.players.find(p=>p.id===id)?.name||'À déterminer';}
function renderMatches(){const list=$('#match-list');list.replaceChildren();const phase=$('#phase').value;const matches=data.matches.filter(m=>phase==='all'||m.phase===phase).slice().sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));if(!matches.length){list.append(empty('Aucun match publié pour le moment.'));return;}for(const m of matches){const item=el('article',undefined,'match'),meta=el('div',undefined,'meta');meta.append(el('span',m.phase+(m.group?' · Groupe '+m.group:'')),el('span',m.date||'Date à confirmer'));const score=validScore(m)?`${m.homeScore} – ${m.awayScore}`:'VS';item.append(meta,el('strong',name(m.home)),el('span',score,'score'),el('strong',name(m.away),'away'));if(m.note)item.append(el('small',m.note,'meta'));list.append(item);}}
function rankGroup(entries,matches){
  const cohorts=new Map();
  for(const p of entries){if(!cohorts.has(p.pts))cohorts.set(p.pts,[]);cohorts.get(p.pts).push(p);}
  for(const cohort of cohorts.values()){
    const direct=new Map(cohort.map(p=>[p.id,{pts:0,diff:0}]));
    for(const m of matches){
      if(m.phase!=='Groupes'||!validScore(m)||!direct.has(m.home)||!direct.has(m.away))continue;
      const a=direct.get(m.home),b=direct.get(m.away),d=m.homeScore-m.awayScore;
      a.diff+=d;b.diff-=d;
      if(d>0)a.pts+=3;else if(d<0)b.pts+=3;else{a.pts++;b.pts++;}
    }
    for(const p of cohort){p.directPts=direct.get(p.id).pts;p.directDiff=direct.get(p.id).diff;}
  }
  return entries.sort((a,b)=>compareRank(a,b)||a.name.localeCompare(b.name));
}
function compareRank(a,b){return b.pts-a.pts||b.directPts-a.directPts||(b.bp-b.bc)-(a.bp-a.bc)||b.bp-a.bp||b.directDiff-a.directDiff;}
function renderStandings(){const dest=$('#standings');dest.replaceChildren();$('#player-count').textContent=`${data.players.length} joueur(s) publié(s)`;const groups=[...new Set(data.players.map(p=>p.group||'Sans groupe'))].sort();if(!groups.length){dest.append(empty('Les classements seront disponibles après la publication des participants.'));return;}for(const g of groups){const entries=data.players.filter(p=>(p.group||'Sans groupe')===g).map(p=>({id:p.id,name:p.name,j:0,v:0,n:0,d:0,bp:0,bc:0,pts:0}));const map=new Map(entries.map(p=>[p.id,p]));for(const m of data.matches){if(m.phase!=='Groupes'||!validScore(m)||!map.has(m.home)||!map.has(m.away))continue;const a=map.get(m.home),b=map.get(m.away);a.j++;b.j++;a.bp+=m.homeScore;a.bc+=m.awayScore;b.bp+=m.awayScore;b.bc+=m.homeScore;if(m.homeScore>m.awayScore){a.v++;a.pts+=3;b.d++;}else if(m.homeScore<m.awayScore){b.v++;b.pts+=3;a.d++;}else{a.n++;b.n++;a.pts++;b.pts++;}}rankGroup(entries,data.matches);dest.append(el('h3',g==='Sans groupe'?g:'Groupe '+g,'group-title'));const wrap=el('div',undefined,'table-wrap'),table=el('table'),head=el('thead'),hr=el('tr');for(const t of ['#','Joueur','MJ','V','N','D','BP','BC','Diff.','Pts']){const th=el('th',t);th.scope='col';hr.append(th);}head.append(hr);table.append(head);const tbody=el('tbody');let rank=1;entries.forEach((p,i)=>{const prev=entries[i-1];if(i&&compareRank(p,prev)!==0)rank=i+1;const row=el('tr');for(const v of [rank,p.name,p.j,p.v,p.n,p.d,p.bp,p.bc,p.bp-p.bc,p.pts])row.append(el('td',String(v)));tbody.append(row);});table.append(tbody);wrap.append(table);dest.append(wrap);if(entries.some((p,i)=>i>0&&compareRank(p,entries[i-1])===0))dest.append(el("p","Égalité résiduelle : rang partagé, à départager selon le règlement et les décisions du comité.","muted small"));}}
function renderBracket(){const dest=$('#knockout');dest.replaceChildren();for(const r of rounds){const col=el('section',undefined,'round');col.append(el('h4',r));const matches=data.matches.filter(m=>m.phase===r);if(!matches.length)col.append(el('p','À confirmer','small'));for(const m of matches){const pair=el('div',undefined,'pair');pair.append(el('span',name(m.home)+(validScore(m)?' · '+m.homeScore:'')),el('span',name(m.away)+(validScore(m)?' · '+m.awayScore:'')));if(m.note)pair.append(el('span',m.note,'muted'));col.append(pair);}dest.append(col);}}
function render(){const phase=$('#phase');for(const p of new Set(data.matches.map(m=>m.phase))){const op=el('option',p);op.value=p;phase.append(op);}$('#hero-status').textContent=data.announcement||'Informations à venir';if(data.registrationOpen===true){$('#registration-status').textContent='Les inscriptions sont ouvertes ! Utilise le formulaire officiel.';}renderMatches();renderStandings();renderBracket();}
$('#phase').addEventListener('change',renderMatches);
fetch('data.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(d=>{if(!Array.isArray(d.players)||!Array.isArray(d.matches))throw Error();data=d;render();}).catch(()=>{$('#data-error').hidden=false;render();});
