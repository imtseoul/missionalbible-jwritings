document.documentElement.classList.add('js');
// Fixed editions supply paths relative to the edition root. Live pages use local files.
const editionPaths = {"data/search/11q13.json":"../public-0.51/data/search/11q13.json","data/search/11q19.json":"../public-0.52/data/search/11q19.json","data/search/1qha.json":"../public-0.51/data/search/1qha.json","data/search/1qm.json":"../public-0.51/data/search/1qm.json","data/search/1qphab.json":"../public-0.51/data/search/1qphab.json","data/search/1qs.json":"../public-0.51/data/search/1qs.json","data/search/1qsa.json":"../public-0.51/data/search/1qsa.json","data/search/1qsb.json":"../public-0.51/data/search/1qsb.json","data/search/4q174.json":"../public-0.52/data/search/4q174.json","data/search/4q175.json":"../public-0.51/data/search/4q175.json","data/search/4q394.json":"../public-0.52/data/search/4q394.json","data/search/4q395.json":"../public-0.52/data/search/4q395.json","data/search/4q396.json":"../public-0.52/data/search/4q396.json","data/search/4q397.json":"../public-0.52/data/search/4q397.json","data/search/4q398.json":"../public-0.52/data/search/4q398.json","data/search/4q399.json":"../public-0.52/data/search/4q399.json","data/search/abrah.json":"../public-0.51/data/search/abrah.json","data/search/aet.json":"../public-0.51/data/search/aet.json","data/search/agr.json":"../public-0.51/data/search/agr.json","data/search/ann.json":"../public-0.51/data/search/ann.json","data/search/ant.json":"../public-0.51/data/search/ant.json","data/search/apion.json":"../public-0.51/data/search/apion.json","data/search/apology.json":"../public-0.51/data/search/apology.json","data/search/appian-bc.json":"../public-0.51/data/search/appian-bc.json","data/search/arist.json":"../public-0.51/data/search/arist.json","data/search/bar.json":"../public-0.51/data/search/bar.json","data/search/bel-th.json":"../public-0.51/data/search/bel-th.json","data/search/benefits.json":"../public-0.51/data/search/benefits.json","data/search/cd.json":"../public-0.51/data/search/cd.json","data/search/cher.json":"../public-0.51/data/search/cher.json","data/search/claud.json":"../public-0.51/data/search/claud.json","data/search/conf.json":"../public-0.51/data/search/conf.json","data/search/congr.json":"../public-0.51/data/search/congr.json","data/search/contempl.json":"../public-0.51/data/search/contempl.json","data/search/decal.json":"../public-0.51/data/search/decal.json","data/search/det.json":"../public-0.51/data/search/det.json","data/search/deus.json":"../public-0.51/data/search/deus.json","data/search/diss.json":"../public-0.51/data/search/diss.json","data/search/ebr.json":"../public-0.51/data/search/ebr.json","data/search/ench.json":"../public-0.51/data/search/ench.json","data/search/enoch1-witnesses.json":"../public-0.51/data/search/enoch1-witnesses.json","data/search/enoch1.json":"../public-0.51/data/search/enoch1.json","data/search/epjer.json":"../public-0.51/data/search/epjer.json","data/search/esdras1.json":"../public-0.51/data/search/esdras1.json","data/search/flacc.json":"../public-0.51/data/search/flacc.json","data/search/fug.json":"../public-0.51/data/search/fug.json","data/search/gig.json":"../public-0.51/data/search/gig.json","data/search/her.json":"../public-0.51/data/search/her.json","data/search/hist.json":"../public-0.51/data/search/hist.json","data/search/jdt.json":"../public-0.51/data/search/jdt.json","data/search/joseph.json":"../public-0.51/data/search/joseph.json","data/search/jubilees.json":"../public-0.51/data/search/jubilees.json","data/search/leg.json":"../public-0.51/data/search/leg.json","data/search/legat.json":"../public-0.51/data/search/legat.json","data/search/macc1.json":"../public-0.51/data/search/macc1.json","data/search/macc2.json":"../public-0.51/data/search/macc2.json","data/search/macc3.json":"../public-0.51/data/search/macc3.json","data/search/macc4.json":"../public-0.51/data/search/macc4.json","data/search/migr.json":"../public-0.51/data/search/migr.json","data/search/moses.json":"../public-0.51/data/search/moses.json","data/search/mut.json":"../public-0.51/data/search/mut.json","data/search/nat-hist.json":"../public-0.51/data/search/nat-hist.json","data/search/nero.json":"../public-0.51/data/search/nero.json","data/search/off.json":"../public-0.51/data/search/off.json","data/search/opif.json":"../public-0.51/data/search/opif.json","data/search/peregr.json":"../public-0.51/data/search/peregr.json","data/search/plant.json":"../public-0.51/data/search/plant.json","data/search/pliny.json":"../public-0.51/data/search/pliny.json","data/search/post.json":"../public-0.51/data/search/post.json","data/search/praem.json":"../public-0.51/data/search/praem.json","data/search/praz.json":"../public-0.51/data/search/praz.json","data/search/prman.json":"../public-0.51/data/search/prman.json","data/search/prob.json":"../public-0.51/data/search/prob.json","data/search/ps151.json":"../public-0.51/data/search/ps151.json","data/search/pssol.json":"../public-0.51/data/search/pssol.json","data/search/sacr.json":"../public-0.51/data/search/sacr.json","data/search/seneca.json":"../public-0.51/data/search/seneca.json","data/search/sib.json":"../public-0.51/data/search/sib.json","data/search/sir.json":"../public-0.51/data/search/sir.json","data/search/sobr.json":"../public-0.51/data/search/sobr.json","data/search/somn.json":"../public-0.51/data/search/somn.json","data/search/song3.json":"../public-0.51/data/search/song3.json","data/search/spec.json":"../public-0.51/data/search/spec.json","data/search/sus-th.json":"../public-0.51/data/search/sus-th.json","data/search/t12p.json":"../public-0.51/data/search/t12p.json","data/search/tob-s.json":"../public-0.51/data/search/tob-s.json","data/search/virt.json":"../public-0.51/data/search/virt.json","data/search/vita.json":"../public-0.51/data/search/vita.json","data/search/war.json":"../public-0.51/data/search/war.json","data/search/wisdom.json":"../public-0.51/data/search/wisdom.json","works/11q13/index.html":"../public-0.52/works/11q13/index.html","works/11q19/index.html":"../public-0.52/works/11q19/index.html","works/1qha/index.html":"../public-0.52/works/1qha/index.html","works/1qm/index.html":"../public-0.52/works/1qm/index.html","works/1qphab/index.html":"../public-0.52/works/1qphab/index.html","works/1qs/index.html":"../public-0.52/works/1qs/index.html","works/1qsa/index.html":"../public-0.52/works/1qsa/index.html","works/1qsb/index.html":"../public-0.52/works/1qsb/index.html","works/4q174/index.html":"../public-0.52/works/4q174/index.html","works/4q175/index.html":"../public-0.52/works/4q175/index.html","works/4q394/index.html":"../public-0.52/works/4q394/index.html","works/4q395/index.html":"../public-0.52/works/4q395/index.html","works/4q396/index.html":"../public-0.52/works/4q396/index.html","works/4q397/index.html":"../public-0.52/works/4q397/index.html","works/4q398/index.html":"../public-0.52/works/4q398/index.html","works/4q399/index.html":"../public-0.52/works/4q399/index.html","works/abrah/index.html":"../public-0.52/works/abrah/index.html","works/aet/index.html":"../public-0.52/works/aet/index.html","works/agr/index.html":"../public-0.52/works/agr/index.html","works/ann/index.html":"../public-0.52/works/ann/index.html","works/ant/10/index.html":"../public-0.52/works/ant/10/index.html","works/ant/11/index.html":"../public-0.52/works/ant/11/index.html","works/ant/12/index.html":"../public-0.52/works/ant/12/index.html","works/ant/13/index.html":"../public-0.52/works/ant/13/index.html","works/ant/14/index.html":"../public-0.52/works/ant/14/index.html","works/ant/15/index.html":"../public-0.52/works/ant/15/index.html","works/ant/16/index.html":"../public-0.52/works/ant/16/index.html","works/ant/17/index.html":"../public-0.52/works/ant/17/index.html","works/ant/18/index.html":"../public-0.52/works/ant/18/index.html","works/ant/19/index.html":"../public-0.52/works/ant/19/index.html","works/ant/2/index.html":"../public-0.52/works/ant/2/index.html","works/ant/20/index.html":"../public-0.52/works/ant/20/index.html","works/ant/3/index.html":"../public-0.52/works/ant/3/index.html","works/ant/4/index.html":"../public-0.52/works/ant/4/index.html","works/ant/5/index.html":"../public-0.52/works/ant/5/index.html","works/ant/6/index.html":"../public-0.52/works/ant/6/index.html","works/ant/7/index.html":"../public-0.52/works/ant/7/index.html","works/ant/8/index.html":"../public-0.52/works/ant/8/index.html","works/ant/9/index.html":"../public-0.52/works/ant/9/index.html","works/ant/index.html":"../public-0.52/works/ant/index.html","works/apion/index.html":"../public-0.52/works/apion/index.html","works/apology/index.html":"../public-0.52/works/apology/index.html","works/appian-bc/index.html":"../public-0.52/works/appian-bc/index.html","works/arist/index.html":"../public-0.52/works/arist/index.html","works/bar/index.html":"../public-0.52/works/bar/index.html","works/bel-th/index.html":"../public-0.52/works/bel-th/index.html","works/benefits/2/index.html":"../public-0.52/works/benefits/2/index.html","works/benefits/3/index.html":"../public-0.52/works/benefits/3/index.html","works/benefits/4/index.html":"../public-0.52/works/benefits/4/index.html","works/benefits/5/index.html":"../public-0.52/works/benefits/5/index.html","works/benefits/6/index.html":"../public-0.52/works/benefits/6/index.html","works/benefits/7/index.html":"../public-0.52/works/benefits/7/index.html","works/benefits/index.html":"../public-0.52/works/benefits/index.html","works/cd/index.html":"../public-0.52/works/cd/index.html","works/cher/index.html":"../public-0.52/works/cher/index.html","works/claud/index.html":"../public-0.52/works/claud/index.html","works/conf/index.html":"../public-0.52/works/conf/index.html","works/congr/index.html":"../public-0.52/works/congr/index.html","works/contempl/index.html":"../public-0.52/works/contempl/index.html","works/decal/index.html":"../public-0.52/works/decal/index.html","works/det/index.html":"../public-0.52/works/det/index.html","works/deus/index.html":"../public-0.52/works/deus/index.html","works/diss/2/index.html":"../public-0.52/works/diss/2/index.html","works/diss/3/index.html":"../public-0.52/works/diss/3/index.html","works/diss/4/index.html":"../public-0.52/works/diss/4/index.html","works/diss/index.html":"../public-0.52/works/diss/index.html","works/ebr/index.html":"../public-0.52/works/ebr/index.html","works/ench/index.html":"../public-0.52/works/ench/index.html","works/enoch1-witnesses/index.html":"../public-0.52/works/enoch1-witnesses/index.html","works/enoch1/index.html":"../public-0.52/works/enoch1/index.html","works/epjer/index.html":"../public-0.52/works/epjer/index.html","works/esdras1/index.html":"../public-0.52/works/esdras1/index.html","works/flacc/index.html":"../public-0.52/works/flacc/index.html","works/fug/index.html":"../public-0.52/works/fug/index.html","works/gig/index.html":"../public-0.52/works/gig/index.html","works/her/index.html":"../public-0.52/works/her/index.html","works/hist/index.html":"../public-0.52/works/hist/index.html","works/jdt/index.html":"../public-0.52/works/jdt/index.html","works/joseph/index.html":"../public-0.52/works/joseph/index.html","works/jubilees/index.html":"../public-0.52/works/jubilees/index.html","works/leg/index.html":"../public-0.52/works/leg/index.html","works/legat/index.html":"../public-0.52/works/legat/index.html","works/macc1/index.html":"../public-0.52/works/macc1/index.html","works/macc2/index.html":"../public-0.52/works/macc2/index.html","works/macc3/index.html":"../public-0.52/works/macc3/index.html","works/macc4/index.html":"../public-0.52/works/macc4/index.html","works/migr/index.html":"../public-0.52/works/migr/index.html","works/moses/index.html":"../public-0.52/works/moses/index.html","works/mut/index.html":"../public-0.52/works/mut/index.html","works/nat-hist/index.html":"../public-0.52/works/nat-hist/index.html","works/nero/index.html":"../public-0.52/works/nero/index.html","works/off/index.html":"../public-0.52/works/off/index.html","works/opif/index.html":"../public-0.52/works/opif/index.html","works/peregr/index.html":"../public-0.52/works/peregr/index.html","works/plant/index.html":"../public-0.52/works/plant/index.html","works/pliny/10/index.html":"../public-0.52/works/pliny/10/index.html","works/pliny/2/index.html":"../public-0.52/works/pliny/2/index.html","works/pliny/3/index.html":"../public-0.52/works/pliny/3/index.html","works/pliny/4/index.html":"../public-0.52/works/pliny/4/index.html","works/pliny/5/index.html":"../public-0.52/works/pliny/5/index.html","works/pliny/6/index.html":"../public-0.52/works/pliny/6/index.html","works/pliny/7/index.html":"../public-0.52/works/pliny/7/index.html","works/pliny/8/index.html":"../public-0.52/works/pliny/8/index.html","works/pliny/9/index.html":"../public-0.52/works/pliny/9/index.html","works/pliny/index.html":"../public-0.52/works/pliny/index.html","works/post/index.html":"../public-0.52/works/post/index.html","works/praem/index.html":"../public-0.52/works/praem/index.html","works/praz/index.html":"../public-0.52/works/praz/index.html","works/prman/index.html":"../public-0.52/works/prman/index.html","works/prob/index.html":"../public-0.52/works/prob/index.html","works/ps151/index.html":"../public-0.52/works/ps151/index.html","works/pssol/index.html":"../public-0.52/works/pssol/index.html","works/sacr/index.html":"../public-0.52/works/sacr/index.html","works/seneca/101-110/index.html":"../public-0.52/works/seneca/101-110/index.html","works/seneca/11-20/index.html":"../public-0.52/works/seneca/11-20/index.html","works/seneca/111-120/index.html":"../public-0.52/works/seneca/111-120/index.html","works/seneca/121-124/index.html":"../public-0.52/works/seneca/121-124/index.html","works/seneca/21-30/index.html":"../public-0.52/works/seneca/21-30/index.html","works/seneca/31-40/index.html":"../public-0.52/works/seneca/31-40/index.html","works/seneca/41-50/index.html":"../public-0.52/works/seneca/41-50/index.html","works/seneca/51-60/index.html":"../public-0.52/works/seneca/51-60/index.html","works/seneca/61-70/index.html":"../public-0.52/works/seneca/61-70/index.html","works/seneca/71-80/index.html":"../public-0.52/works/seneca/71-80/index.html","works/seneca/81-90/index.html":"../public-0.52/works/seneca/81-90/index.html","works/seneca/91-100/index.html":"../public-0.52/works/seneca/91-100/index.html","works/seneca/index.html":"../public-0.52/works/seneca/index.html","works/sib/index.html":"../public-0.52/works/sib/index.html","works/sir/index.html":"../public-0.52/works/sir/index.html","works/sobr/index.html":"../public-0.52/works/sobr/index.html","works/somn/index.html":"../public-0.52/works/somn/index.html","works/song3/index.html":"../public-0.52/works/song3/index.html","works/spec/2/index.html":"../public-0.52/works/spec/2/index.html","works/spec/3/index.html":"../public-0.52/works/spec/3/index.html","works/spec/4/index.html":"../public-0.52/works/spec/4/index.html","works/spec/index.html":"../public-0.52/works/spec/index.html","works/sus-th/index.html":"../public-0.52/works/sus-th/index.html","works/t12p/ash/index.html":"../public-0.52/works/t12p/ash/index.html","works/t12p/benj/index.html":"../public-0.52/works/t12p/benj/index.html","works/t12p/dan/index.html":"../public-0.52/works/t12p/dan/index.html","works/t12p/gad/index.html":"../public-0.52/works/t12p/gad/index.html","works/t12p/index.html":"../public-0.52/works/t12p/index.html","works/t12p/iss/index.html":"../public-0.52/works/t12p/iss/index.html","works/t12p/jos/index.html":"../public-0.52/works/t12p/jos/index.html","works/t12p/jud/index.html":"../public-0.52/works/t12p/jud/index.html","works/t12p/levi/index.html":"../public-0.52/works/t12p/levi/index.html","works/t12p/naph/index.html":"../public-0.52/works/t12p/naph/index.html","works/t12p/sim/index.html":"../public-0.52/works/t12p/sim/index.html","works/t12p/zeb/index.html":"../public-0.52/works/t12p/zeb/index.html","works/tob-s/index.html":"../public-0.52/works/tob-s/index.html","works/virt/index.html":"../public-0.52/works/virt/index.html","works/vita/index.html":"../public-0.52/works/vita/index.html","works/war/2/index.html":"../public-0.52/works/war/2/index.html","works/war/3/index.html":"../public-0.52/works/war/3/index.html","works/war/4/index.html":"../public-0.52/works/war/4/index.html","works/war/5/index.html":"../public-0.52/works/war/5/index.html","works/war/6/index.html":"../public-0.52/works/war/6/index.html","works/war/7/index.html":"../public-0.52/works/war/7/index.html","works/war/index.html":"../public-0.52/works/war/index.html","works/wisdom/index.html":"../public-0.52/works/wisdom/index.html"};
const editionFile = path => new URL('../'+(editionPaths[path] || path),import.meta.url);
const $=(s,r=document)=>r.querySelector(s);
// A query that starts with a Latin letter (an abbreviation such as Ant.) must not begin inside a longer Latin word (Plant.).
const hit=(text,q)=>{if(!/^[a-z]/.test(q))return text.includes(q);for(let i=text.indexOf(q);i>=0;i=text.indexOf(q,i+1))if(i===0||!/[a-z]/.test(text[i-1]))return true;return false;};
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().normalize('NFC').replace(/[\s.,:·'’‘“”()\-]/g,'');
const live=s=>{const n=$('#live');if(n)n.textContent=s;};
// A citation is a work name (abbreviation, title, author and title, alias) followed by a reference, optionally a range of the same unit: Ann. 12.54-55.
const citeOf = query => {
  // Manuscript sigla such as 4Q175 end in digits, separated from their reference by a space.
  const match = query.trim().match(/^(.+?)\s+(\d+(?:\.\d+)*)(?:\s*-\s*(\d+(?:\.\d+)*))?$/)
    || query.trim().match(/^(.*?[^\d\s.])[\s.]*(\d+(?:\.\d+)*)(?:\s*-\s*(\d+(?:\.\d+)*))?$/);
  if (!match) return null;
  const start = match[2].split('.').map(Number);
  const tail = match[3] ? match[3].split('.').map(Number) : null;
  if (tail && tail.length > start.length) return null;
  return {name: norm(match[1]), start, end: tail ? [...start.slice(0, start.length - tail.length), ...tail] : start};
};
const cmpRef=(a,b)=>{for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0;};
const refIn = (reference, citation) => {
  const match = reference.match(/^(\d+(?:\.\d+)*)([a-z])?(?:-(\d+(?:\.\d+)*))?$/i);
  if (!match) return false;
  const start = match[1].split('.').map(Number);
  if (start.length < citation.start.length || match[2] && start.length === citation.start.length) return false;
  const tail = match[3] ? match[3].split('.').map(Number) : null;
  if (tail && tail.length > start.length) return false;
  const end = tail ? [...start.slice(0, start.length - tail.length), ...tail] : start;
  return cmpRef(start.slice(0, citation.start.length), citation.end) <= 0
    && cmpRef(end.slice(0, citation.start.length), citation.start) >= 0;
};
const menu=$('.menu-toggle'),nav=$('#site-nav');
if(menu){menu.hidden=false;menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))menu.click();});}

// Preserve links handed out by the initial hash-routed prototype.
if(location.hash.startsWith('#/')){
  const [route,query='']=location.hash.slice(2).split('?');const params=new URLSearchParams(query);const [kind,id]=route.split('/');
  let target='index.html';
  if(kind==='read'&&id){target='works/'+encodeURIComponent(id)+'/index.html';const ref=params.get('p');if(ref)target+='#p-'+ref.replaceAll('.','-');}
  else if(kind==='bible')target='bible/index.html'+(query?'?'+query:'');
  else if(kind==='topics')target='topics/'+(id?encodeURIComponent(id)+'/':'')+'index.html';
  else if(kind==='about')target='about/index.html';
  else if(kind==='library')target='index.html'+(query?'?'+query:'');
  location.replace("/releases/public-0.54/"+target);
}

const narrow=window.matchMedia('(max-width:700px)');
for(const panel of document.querySelectorAll('.author-menu,.reading-settings'))panel.open=!narrow.matches;
narrow.addEventListener('change',()=>{for(const panel of document.querySelectorAll('.author-menu,.reading-settings'))panel.open=!narrow.matches;});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const panel of document.querySelectorAll('.chapter-menu,.reading-settings,.author-menu'))if(narrow.matches&&panel.open){panel.open=false;panel.querySelector('summary')?.focus();}});
const catalog=$('.catalog-page');
if(catalog){
  const params=new URLSearchParams(location.search);let corpus=params.get('corpus')||params.get('group')||'all',author=params.get('author')||'all';
  const input=$('#q');input.value=params.get('q')||'';const rows=[...document.querySelectorAll('.catalog-row')];
  const metadata=new Map(rows.map(row=>[row.dataset.work,norm(row.dataset.search)]));
  let bodyIndex=null,bodyRequest=null,bodyFailed=false;
  const loadBodyIndex=()=>{
    if(bodyRequest)return;
    bodyRequest=fetch(editionFile('data/search.json')).then(response=>{
      if(!response.ok)throw Error('Search index request failed');
      return response.json();
    }).then(async data=>{
      if(data.schema_version==='ancient-library-search-delta-1'){
        if(!/^public-[0-9]+(?:[.][0-9]+)+$/.test(data.base_release))throw Error('Invalid search base');
        const response=await fetch(editionFile('../'+data.base_release+'/data/search.json'));
        if(!response.ok)throw Error('Search base request failed');
        const full=await response.json();
        if(full.schema_version!=='ancient-library-search-1')throw Error('Unexpected search base');
        full.works={...full.works,...data.works};
        for(const key of data.removed)delete full.works[key];
        data=full;
      }
      if(data.schema_version!=='ancient-library-search-1'||!rows.every(row=>typeof data.works?.[row.dataset.work]==='string'))throw Error('Search index format differs');
      bodyIndex=new Map(Object.entries(data.works));bodyFailed=false;refresh(false);
    }).catch(()=>{bodyRequest=null;bodyFailed=true;refresh(false);});
  };
  const refresh=(update=true)=>{
    let total=0;const q=norm(input.value.trim());
    // Title, author and abbreviation matches come first; works found only in the text open with the more button.
    const filtered=rows.filter(row=>(corpus==='all'||row.dataset.corpus===corpus)&&(author==='all'||row.dataset.author===author));
    const cite=citeOf(input.value),citeRows=cite?filtered.filter(row=>(row.dataset.cite||'').split('|').includes(cite.name)):[];
    const loading=Boolean(q&&!citeRows.length&&!bodyIndex&&!bodyFailed);
    const byMeta=new Set(citeRows.length?citeRows:q?filtered.filter(row=>hit(metadata.get(row.dataset.work),q)):filtered);
    const byBody=q&&bodyIndex&&!citeRows.length?filtered.filter(row=>!byMeta.has(row)&&hit(bodyIndex.get(row.dataset.work),q)):[];
    const showBody=expanded||byMeta.size===0;
    for(const row of rows){const visible=byMeta.has(row)||(showBody&&byBody.includes(row));row.hidden=!visible;if(visible)total++;}
    more.hidden=showBody||!byBody.length;more.textContent='본문·주제에서 찾은 '+byBody.length+'편 더 보기';
    // Author and corpus headings follow their works: a heading with no visible work is hidden.
    for(const group of document.querySelectorAll('.author-group'))group.hidden=!group.querySelector('.catalog-row:not([hidden])');
    for(const group of document.querySelectorAll('.corpus-group'))group.hidden=!group.querySelector('.author-group:not([hidden])');
    $('.catalog-results').setAttribute('aria-busy',String(loading));
    $('.result-count').textContent=loading?'본문 검색 중…':'문헌 '+total+'편'+(q&&bodyFailed?' · 문헌 정보 검색 결과입니다. 본문 검색을 불러오지 못했습니다.':'');$('#selected-author').textContent=author==='all'?'전체 저자':author;$('.empty-result').hidden=loading||total!==0;
    document.querySelectorAll('[data-filter-group] a').forEach(a=>{const group=a.closest('[data-filter-group]').dataset.filterGroup;a.setAttribute('aria-current',String(a.dataset.filter===(group==='corpus'?corpus:author)));});
    if(update){const p=new URLSearchParams();if(input.value.trim())p.set('q',input.value.trim());if(corpus!=='all')p.set('corpus',corpus);if(author!=='all')p.set('author',author);history.replaceState(null,'',location.pathname+(p.size?'?'+p:''));}
    if(loading)loadBodyIndex();
    passageSearch(citeRows.length||q&&bodyIndex?input.value.trim():'',rows.filter(row=>!row.hidden).map(row=>row.dataset.work),citeRows.length?cite:null);
  };
  const more=document.createElement('button');more.type='button';more.className='more-results';more.hidden=true;$('.result-count').after(more);
  let expanded=false;more.addEventListener('click',()=>{expanded=true;refresh(false);live($('.result-count').textContent);});
  // Passage results: per-work search files are fetched only for works that match, a few at a time.
  const panel=document.createElement('section');panel.className='passage-results';panel.hidden=true;panel.setAttribute('aria-label','대목 검색 결과');
  panel.innerHTML='<h2>대목</h2><ol></ol><button type="button" class="more-passages" hidden>대목 더 보기</button>';
  $('.catalog-results .result-count').before(panel);
  const workFiles=new Map(),esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const loadWork=id=>{if(!workFiles.has(id))workFiles.set(id,fetch(editionFile('data/search/'+id+'.json')).then(r=>{if(!r.ok)throw Error('search file');return r.json();}).then(d=>({...d,norm:d.rows.map(r=>norm(r[2]))})));return workFiles.get(id);};
  const snippet=(text,raw)=>{const i=text.toLowerCase().indexOf(raw.toLowerCase());if(i<0)return esc(text.length>90?text.slice(0,90)+'…':text);const a=Math.max(0,i-36),b=Math.min(text.length,i+raw.length+54);return (a?'…':'')+esc(text.slice(a,i))+'<mark>'+esc(text.slice(i,i+raw.length))+'</mark>'+esc(text.slice(i+raw.length,b))+(b<text.length?'…':'');};
  let passageQuery=null,passageCite=null,passageWorks=[],cursor={work:0,row:0},shown=0,searching=false;
  const listMore=async(limit=20)=>{
    if(searching)return;searching=true;const q=passageQuery,c=passageCite,target=shown+limit,list=panel.querySelector('ol');
    while(shown<target&&cursor.work<passageWorks.length&&q===passageQuery){
      let data;try{data=await loadWork(passageWorks[cursor.work]);}catch{cursor.work++;cursor.row=0;continue;}
      if(q!==passageQuery)break;const n=norm(q);
      for(;cursor.row<data.rows.length&&shown<target;cursor.row++){
        const [ref,label,korean,page]=data.rows[cursor.row];
        if(c?!refIn(ref,c):!hit(data.norm[cursor.row],n))continue;
        // Citation results open the passage itself; word results also carry the term for highlighting.
        const href=editionFile(data.pages[page]);if(!c)href.search='q='+encodeURIComponent(q);href.hash='p-'+ref.replaceAll('.','-');
        list.insertAdjacentHTML('beforeend','<li><a href="'+esc(href.pathname+href.search+href.hash)+'"><span class="passage-hit-ref">'+esc(data.title)+' '+esc(label)+'</span><span class="passage-hit-text">'+(c?esc(korean.length>90?korean.slice(0,90)+'…':korean):snippet(korean,q))+'</span></a></li>');shown++;
      }
      if(cursor.row>=data.rows.length){cursor.work++;cursor.row=0;}
    }
    if(q===passageQuery){panel.hidden=shown===0;panel.querySelector('h2').textContent='대목 '+shown+(cursor.work<passageWorks.length?'곳 이상':'곳');panel.querySelector('.more-passages').hidden=cursor.work>=passageWorks.length;}
    searching=false;
  };
  const passageSearch=(q,works,cite=null)=>{
    if(!cite&&(norm(q).length<2||/^[a-z]/i.test(q)&&/\d/.test(q))){passageQuery=null;passageSearch.key=null;panel.hidden=true;return;}
    const key=q+'|'+works.join();if(key===passageSearch.key)return;passageSearch.key=key;
    passageQuery=q;passageCite=cite;passageWorks=works;cursor={work:0,row:0};shown=0;searching=false;panel.querySelector('ol').innerHTML='';listMore();
  };
  panel.querySelector('.more-passages').addEventListener('click',()=>listMore());
  input.addEventListener('input',()=>{bodyFailed=false;expanded=false;refresh();});$('.search').addEventListener('submit',e=>{e.preventDefault();bodyFailed=false;refresh();live($('.result-count').textContent);});
  document.querySelectorAll('[data-filter-group] a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const group=a.closest('[data-filter-group]').dataset.filterGroup;if(group==='corpus')corpus=a.dataset.filter;else{author=a.dataset.filter;if(narrow.matches)a.closest('details').open=false;}refresh();}));
  refresh(false);
}

const bookNames={마:'마태복음',막:'마가복음',눅:'누가복음',요:'요한복음',행:'사도행전',롬:'로마서',고전:'고린도전서',고후:'고린도후서',갈:'갈라디아서',엡:'에베소서',빌:'빌립보서',골:'골로새서',살전:'데살로니가전서',살후:'데살로니가후서',딤전:'디모데전서',딤후:'디모데후서',딛:'디도서',몬:'빌레몬서',히:'히브리서',약:'야고보서',벧전:'베드로전서',벧후:'베드로후서',요일:'요한일서',요이:'요한이서',요삼:'요한삼서',유:'유다서',계:'요한계시록'};
function parseBible(input){let s=input;for(const [a,b] of Object.entries(bookNames).sort((x,y)=>y[1].length-x[1].length))s=s.replace(b,a);const m=s.trim().match(/^([가-힣]+)\s*(\d+)(?::(\d+)(?:-(\d+))?)?$/);return m?{book:m[1],chapter:+m[2],start:+(m[3]||0),end:+(m[4]||m[3]||999)}:null;}
if($('#bible-search')){
  const input=$('#bible-q');input.value=new URLSearchParams(location.search).get('q')||'';const rows=[...document.querySelectorAll('.bible-row')];
  const refresh=()=>{let count=0;const q=input.value.trim(),search=parseBible(q);for(const row of rows){const ref=row.dataset.reference,actual=parseBible(ref);let show=!q;if(q&&actual&&search)show=actual.book===search.book&&actual.chapter===search.chapter&&actual.start<=search.end&&search.start<=actual.end;else if(q)show=norm(ref+' '+bookNames[actual?.book]).includes(norm(q));row.hidden=!show;if(show)count++;}for(const g of document.querySelectorAll('.bible-book'))g.hidden=!g.querySelector('.bible-row:not([hidden])');$('.bible-count').textContent=count+'개 연결';$('.empty-result').hidden=count!==0;history.replaceState(null,'',location.pathname+(q?'?q='+encodeURIComponent(q):''));};
  input.addEventListener('input',refresh);$('#bible-search').addEventListener('submit',e=>{e.preventDefault();refresh();});refresh();
}

if($('.reader')){
  const store=(key,value)=>{try{localStorage.setItem(key,value);}catch{}};
  const read=(key,fallback)=>{try{return localStorage.getItem(key)||fallback;}catch{return fallback;}};
  let scale=Number(read('nt-reading-scale','100'));if(!Number.isFinite(scale)||scale<85||scale>140)scale=100;
  const fonts=$('.font-controls');fonts.hidden=false;
  function setSize(){document.documentElement.style.setProperty('--reader-size',(18*scale/100)+'px');$('#font-size').textContent=scale+'%';$('[data-size="-1"]').disabled=scale<=85;$('[data-size="1"]').disabled=scale>=140;store('nt-reading-scale',String(scale));}
  document.querySelectorAll('[data-size]').forEach(b=>b.addEventListener('click',()=>{scale=b.dataset.size==='reset'?100:Math.max(85,Math.min(140,scale+Number(b.dataset.size)*5));setSize();}));setSize();
  const source=$('.source-toggle');source.hidden=false;const toggle=$('#show-original');toggle.checked=read('nt-reading-original','true')==='true';
  const setSource=()=>{document.body.classList.toggle('hide-source',!toggle.checked);store('nt-reading-original',String(toggle.checked));};toggle.addEventListener('change',setSource);setSource();
  document.querySelectorAll('.reading-tools>details').forEach(panel=>panel.addEventListener('toggle',()=>{if(narrow.matches&&panel.open)document.querySelectorAll('.reading-tools>details').forEach(other=>{if(other!==panel)other.open=false;});}));
  document.addEventListener('click',e=>{if(narrow.matches&&!e.target.closest('.reading-tools'))document.querySelectorAll('.reading-tools>details').forEach(panel=>panel.open=false);});
  document.querySelectorAll('.chapter-menu a').forEach(a=>a.addEventListener('click',()=>a.closest('.chapter-menu').open=false));
  const reader=$('.reader'),passages=[...document.querySelectorAll('.passage')];
  const passageIndexes=new Map(passages.map((p,i)=>[p.dataset.ref,i]));
  // The text is one tab stop: up and down move between passages, right or Enter explores the phrase alignment.
  const noteLinks=new Map();
  for(const passage of passages){const link=passage.querySelector('.note-link');if(link){link.tabIndex=-1;noteLinks.set(passage,link);}}
  for(const unit of reader.querySelectorAll('[data-align]'))unit.tabIndex=-1;
  const keys=document.createElement('p');keys.id='reader-keys';keys.className='sr-only';keys.textContent='위아래 화살표로 대목을 옮깁니다. 오른쪽 화살표나 Enter로 표현 대응을 살펴보고 Esc로 대목에 돌아옵니다.';reader.append(keys);
  let roving=null,hinted=false;
  function setRoving(passage){
    if(!passage||passage===roving)return;
    if(roving){roving.removeAttribute('tabindex');roving.removeAttribute('aria-label');roving.removeAttribute('aria-describedby');noteLinks.get(roving)?.setAttribute('tabindex','-1');}
    roving=passage;passage.tabIndex=0;passage.setAttribute('aria-label',passage.querySelector('.passage-number').textContent.trim());
    if(!hinted)passage.setAttribute('aria-describedby','reader-keys');
    noteLinks.get(passage)?.removeAttribute('tabindex');
  }
  setRoving(passages[0]);
  reader.addEventListener('focusin',e=>{const passage=e.target.closest?.('.passage');if(passage)setRoving(passage);});
  reader.addEventListener('keydown',e=>{
    const passage=e.target;if(!passage.classList?.contains('passage')||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(e.key==='ArrowRight'||e.key==='Enter'){const unit=passage.querySelector('.translation [data-align]');if(unit){e.preventDefault();unit.focus();}return;}
    const i=passageIndexes.get(passage.dataset.ref);
    const next=e.key==='ArrowDown'?passages[i+1]:e.key==='ArrowUp'?passages[i-1]:e.key==='Home'?passages[0]:e.key==='End'?passages.at(-1):undefined;
    if(next===undefined&&!['ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();if(!next)return;
    if(!hinted){hinted=true;passage.removeAttribute('aria-describedby');}
    setRoving(next);next.focus();
  });
  const chapterLinks=[...document.querySelectorAll('[data-chapter-link]')],rangeGroups=new Map(),columnGroups=new Map();
  for(const link of chapterLinks){
    const key=link.dataset.rangeStart+':'+link.dataset.rangeEnd;
    if(!rangeGroups.has(key))rangeGroups.set(key,{start:Number(link.dataset.rangeStart),end:Number(link.dataset.rangeEnd),links:[]});
    rangeGroups.get(key).links.push(link);link.setAttribute('aria-current','false');
    if(link.dataset.sourceColumn){if(!columnGroups.has(link.dataset.sourceColumn))columnGroups.set(link.dataset.sourceColumn,[]);columnGroups.get(link.dataset.sourceColumn).push(link);}
  }
  const ranges=[...rangeGroups.values()];let markedLinks=[],openBook=null;
  // Multi-book works: a row of book buttons stays on top of the index and shows one book's ranges at a time.
  const showBook=book=>{for(const group of document.querySelectorAll('.nav-book'))group.open=group.dataset.book===book;for(const button of document.querySelectorAll('.nav-book-switch button'))button.setAttribute('aria-pressed',String(button.dataset.book===book));};
  for(const index of document.querySelectorAll('.grouped-nav')){
    const switcher=document.createElement('div');switcher.className='nav-book-switch';switcher.setAttribute('role','group');switcher.setAttribute('aria-label','권 선택');
    for(const group of index.querySelectorAll('.nav-book')){const button=document.createElement('button');button.type='button';button.textContent=button.dataset.book=group.dataset.book;button.setAttribute('aria-pressed',String(group.open));button.addEventListener('click',()=>showBook(group.dataset.book));switcher.append(button);}
    index.prepend(switcher);
  }
  // The book being read opens when the reading position enters it.
  const followBook=links=>{const group=links[0]?.closest('.nav-book');if(!group||group.dataset.book===openBook)return;openBook=group.dataset.book;showBook(openBook);};
  const position=$('.tools-range');
  const showPosition=link=>{if(!position)return;const book=link?.closest('.nav-book')?.dataset.book,label=link?.textContent.trim()||'';position.textContent=book&&!label.includes(book)?book+' '+label:label;};
  const markLinks=links=>{if(links===markedLinks)return;for(const link of markedLinks)link.setAttribute('aria-current','false');for(const link of links)link.setAttribute('aria-current','true');markedLinks=links;followBook(links);showPosition(links[0]);};
  function firstAfter(items,before){let lo=0,hi=items.length;while(lo<hi){const mid=(lo+hi)>>>1;if(before(items[mid]))lo=mid+1;else hi=mid;}return lo;}
  const markRange=ref=>{const i=passageIndexes.get(ref);const range=i===undefined?null:ranges[firstAfter(ranges,r=>r.end<i)];markLinks(range&&range.start<=i?range.links:[]);};
  const columnLinks=[...document.querySelectorAll('.chapter-index a[data-source-column]')];
  const lineTargets=[...document.querySelectorAll('.original [id][data-source-column]')];
  const markColumn=column=>markLinks(columnGroups.get(column)||[]);
  // Long works are split into book (or letter-group) pages; an address for another part moves there.
  const partFor=id=>{if(!reader.dataset.parts)return null;const m=id.match(/^(?:p|note)-(\d+)/);if(!m)return null;const n=Number(m[1]),parts=JSON.parse(reader.dataset.parts);
    if(reader.dataset.partScheme==='book')return parts[m[1]]??null;
    for(const [key,path] of Object.entries(parts)){const [a,b=a]=key.split('-').map(Number);if(n>=a&&n<=b)return path;}return null;};
  function targetHash(){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}const target=document.getElementById(id);if(!target){const path=partFor(id);if(path)location.replace(reader.dataset.partRoot+path+'#'+id);return;}if(id.startsWith('note-')){const details=target.closest('details');if(details)details.open=true;}const ref=target.closest('[data-ref]')?.dataset.ref;markRange(ref);if(target.dataset.sourceColumn)markColumn(target.dataset.sourceColumn);requestAnimationFrame(()=>{target.scrollIntoView({block:'start'});scheduleRange();});}
  let frame=null;
  function refreshRange(){
    frame=null;const y=innerHeight*.18;
    const selected=passages[Math.min(passages.length-1,firstAfter(passages,target=>target.getBoundingClientRect().bottom<=y))];
    if(selected&&!reader.contains(document.activeElement))setRoving(selected);
    if(columnLinks.length&&!document.body.classList.contains('hide-source')){
      const line=lineTargets[Math.max(0,firstAfter(lineTargets,target=>target.getBoundingClientRect().top<=y)-1)];
      if(line)markColumn(line.dataset.sourceColumn);
      return;
    }
    if(selected)markRange(selected.dataset.ref);
  }
  function scheduleRange(){if(frame===null)frame=requestAnimationFrame(refreshRange);}
  window.addEventListener('hashchange',targetHash);targetHash();
  window.addEventListener('scroll',scheduleRange,{passive:true});window.addEventListener('resize',scheduleRange);
  toggle.addEventListener('change',scheduleRange);
  if('ResizeObserver' in window)new ResizeObserver(scheduleRange).observe($('.reader'));
  document.fonts?.ready.then(scheduleRange);
  scheduleRange();
  // Search term from the catalogue: mark matches and step through the passages that contain them.
  const term=(new URLSearchParams(location.search).get('q')||'').trim();
  if(term.length>=2){
    const lower=term.toLowerCase(),found=passages.filter(p=>p.textContent.toLowerCase().includes(lower));
    if(found.length){
      if('highlights' in CSS){const ranges=[];for(const p of found){const walker=document.createTreeWalker(p.querySelector('.passage-body'),NodeFilter.SHOW_TEXT);for(let n=walker.nextNode();n;n=walker.nextNode()){const t=n.data.toLowerCase();for(let i=t.indexOf(lower);i>=0;i=t.indexOf(lower,i+lower.length)){const r=new Range();r.setStart(n,i);r.setEnd(n,i+term.length);ranges.push(r);}}}CSS.highlights.set('search-term',new Highlight(...ranges));}
      else for(const p of found)p.classList.add('has-term');
      const bar=document.createElement('div');bar.className='term-bar';bar.setAttribute('role','group');bar.setAttribute('aria-label','검색어 이동');
      bar.innerHTML='<span class="term-label"></span><button type="button" data-step="-1" aria-label="이전 일치">↑</button><button type="button" data-step="1" aria-label="다음 일치">↓</button><a class="term-close" aria-label="검색어 표시 끄기">✕</a>';
      bar.querySelector('.term-close').href=location.pathname+location.hash;
      $('.reading-tools').after(bar);document.body.classList.add('has-term-bar');
      let at=Math.max(0,found.findIndex(p=>'#'+p.id===location.hash));
      const show=(move=true)=>{bar.querySelector('.term-label').textContent='‘'+term+'’ '+(at+1)+'/'+found.length;if(move){found[at].scrollIntoView({block:'start'});setRoving(found[at]);}};
      bar.addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(!b)return;at=(at+Number(b.dataset.step)+found.length)%found.length;show();});
      show(!location.hash);
    }
  }
  // Citation: author, work, reference, fixed edition address.
  let release=null;const releaseId=()=>release??=fetch(new URL('../catalog.json',import.meta.url)).then(r=>r.json()).then(c=>c.release_id).catch(()=>null);
  const root=new URL('../',import.meta.url);
  for(const button of document.querySelectorAll('.cite-button')){button.hidden=false;button.addEventListener('click',async()=>{
    const passage=button.closest('.passage'),id=await releaseId(),path=location.pathname.slice(root.pathname.length);
    const url=root.origin+root.pathname+(id&&!root.pathname.endsWith('/releases/'+id+'/')?'releases/'+id+'/':'')+path+'#'+passage.id;
    const text=($('.work-author')?.textContent.trim()||'')+', 『'+$('.work-heading h1').textContent.trim()+'』 '+button.dataset.cite+'. 신약 연구 문헌도서관 한국어 번역'+(id?'('+id+')':'')+'. '+url;
    try{await navigator.clipboard.writeText(text);live('인용을 복사했습니다: '+button.dataset.cite);button.textContent='복사됨';setTimeout(()=>button.textContent='인용',1600);}
    catch{let box=passage.querySelector('.cite-fallback');if(!box){box=document.createElement('p');box.className='cite-fallback';passage.querySelector('.passage-body').append(box);}box.textContent=text;getSelection().selectAllChildren(box);live('인용문을 선택했습니다. 복사하세요.');}
  });}
}

// Back to top: appears once the reader has scrolled a screen or more.
{
  const top=document.createElement('button');top.type='button';top.className='to-top';top.hidden=true;top.textContent='맨 위로';top.setAttribute('aria-label','맨 위로 이동');document.body.append(top);
  let shown=false,queued=false;
  const update=()=>{queued=false;const on=scrollY>innerHeight*1.2;if(on!==shown){shown=on;top.hidden=!on;}};
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update);}},{passive:true});update();
  top.addEventListener('click',()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});(document.querySelector('h1')||document.body).focus?.({preventScroll:true});});
}
