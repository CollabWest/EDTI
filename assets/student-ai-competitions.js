(function(){
  function typeFor(name){
    const n=(name||'').toLowerCase();
    return /showcase|convening|program|school news|news roundup|editorial|existing research/.test(n)?'showcase':'competition';
  }
  function render(){
    const grid=document.querySelector('[data-competition-grid]');
    if(!grid||!Array.isArray(window.STG_PROJECTS))return;
    const map=new Map();
    window.STG_PROJECTS.forEach(p=>{
      const name=(p.competition||'').trim();
      if(!name||/competition name to verify/i.test(name))return;
      if(!map.has(name))map.set(name,[]);
      const list=map.get(name);
      if(list.length<4&&p.name&&!list.some(x=>x.name===p.name))list.push(p);
    });
    const entries=[...map.entries()].sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0]));
    const count=document.querySelector('[data-competition-count]'); if(count)count.textContent=entries.length;
    grid.innerHTML=entries.map(([name,projects])=>{
      const type=typeFor(name); const label=type==='competition'?'Competition':'Showcase / program';
      return `<article class="competition-card" data-type="${type}"><p class="competition-card-type">${label}</p><h3>${name}</h3><p>${type==='competition'?'A place for students to test an idea, share what they built, and learn alongside other young makers.':'A program, showcase, or community helping student builders bring their work to a wider audience.'}</p><div class="competition-card-projects">${projects.map(p=>`<span class="competition-project">${p.name}</span>`).join('')}</div><p class="competition-card-count">${projects.length} connected project${projects.length===1?'':'s'}</p></article>`;
    }).join('');
    document.querySelectorAll('.competition-filters button').forEach(button=>button.addEventListener('click',()=>{
      document.querySelectorAll('.competition-filters button').forEach(b=>b.classList.toggle('is-active',b===button));
      const filter=button.dataset.filter; document.querySelectorAll('.competition-card').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.type!==filter});
    }));
  }
  if(window.STG_PROJECTS)render(); else window.addEventListener('load',render);
})();
