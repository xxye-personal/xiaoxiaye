'use strict'
const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const drive = id => 'https://drive.google.com/file/d/' + encodeURIComponent(id) + '/view'
const link = (url, label) => /^(https:\/\/|[a-z]+\.html#)/i.test(url)
  ? '<a href="'+esc(url)+'">'+esc(label)+'</a>' : ''
const labelFor = p => p.status || p.year || 'Working paper'
const names = arr => arr.length < 2 ? arr.join('') : arr.slice(0,-1).join(', ') + ' and ' + arr.at(-1)
const withAuthors = p => {
  const coauthors = p.authors.split(', ').filter(a => a !== 'Xiaoxia Ye')
  return coauthors.length ? 'With ' + names(coauthors) : 'Xiaoxia Ye'
}
const menu = $('#menu')
const mobile = matchMedia('(max-width: 925px)')
function toggleMenu(open){
  $('#mainnav').classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Close menu':'Open menu')
}
function fitNav(){
  menu.hidden = !mobile.matches
  toggleMenu(false)
}
document.body.classList.add('enhanced')
fitNav()
mobile.addEventListener('change', fitNav)
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', e => { if(!menu.contains(e.target)) toggleMenu(false) })
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && $('#mainnav').classList.contains('open')){toggleMenu(false);menu.focus()}
})
$('header').addEventListener('focusout', e => {if(e.relatedTarget && !$('header').contains(e.relatedTarget))toggleMenu(false)})

if($('#features')){
  $('#features').innerHTML = papers.filter(p=>p.art).map(p => {
    const figure = esc(p.art) + '?v=3'
    return '<article class="feature">'+
      '<a class="art" href="'+figure+'" target="_blank" rel="noopener" title="Open full-size figure in a new tab">'+
        '<img alt="'+esc(p.artAlt || p.title)+'" src="'+figure+'">'+
        '<span class="sr">Open full-size figure in a new tab</span>'+
        '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 7v6M7 10h6"/></svg>'+
      '</a>'+
      '<div class="source">'+esc(p.journal.replace(" and Quantitative"," & Quantitative"))+" · "+esc(labelFor(p))+'</div>'+
      '<h3><a href="research.html#'+esc(p.id)+'">'+esc(p.title)+'</a></h3>'+
      '<p class="by">'+esc(withAuthors(p))+'</p></article>'
  }).join('')
}
if($('#archives')){
  $('#archives').innerHTML = papers.filter(p=>p.code).map(p =>
    '<article><a href="research.html#'+esc(p.id)+'"><h3>'+esc(p.title)+'</h3></a>'+
    '<div class="by">'+esc(p.journal)+' · '+esc(p.year)+'</div>'+
    '<a class="text-link" href="'+drive(p.code)+'">Replication code (ZIP)</a></article>'
  ).join('')
}

function bib(p){
  const authors=p.authors.split(', ').map(a=>{
    const parts=a.trim().split(' ')
    return parts.pop()+', '+parts.join(' ')
  })
  const key=(authors[0].split(',')[0]+p.year+p.id).replace(/[^a-zA-Z0-9]/g,'')
  const fields={title:'{'+p.title+'}',author:authors.join(' and '),journal:p.journal,year:p.year,
    volume:p.volume,number:p.issue,pages:p.pages,doi:p.doi,note:p.status}
  const lines=Object.entries(fields).filter(([,v])=>v).map(([k,v])=>
    '  '+k+' = {'+String(v).replaceAll('&','\\&').replaceAll('–','--')+'}')
  return {key,text:'@article{'+key+',\n'+lines.join(',\n')+'\n}\n'}
}
function cite(p){
  const {key,text}=bib(p)
  const modal=$('#citation')
  $('dialog pre').textContent=text
  $('#copy').textContent='Copy BibTeX'
  $('#copied').textContent=''
  $('#save').href='data:text/plain;charset=utf-8,'+encodeURIComponent(text)
  $('#save').download=key+'.bib'
  $('#close').onclick=()=>modal.close()
  modal.onclick=e=>{if(e.target!==modal) return
    const box=modal.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)modal.close()
  }
  $('#copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(text)
      $('#copy').textContent='Copied'
      $('#copied').textContent='Citation copied'
    } catch{
      const range=document.createRange()
      range.selectNodeContents($('dialog pre'))
      getSelection().removeAllRanges()
      getSelection().addRange(range)
      $('#copy').textContent='Text selected · Use Ctrl/Cmd + C'
    }
  }
  modal.showModal()
}
function renderEntry(p){
  const title=esc(p.title)
  const discussion=p.type==='discussions', erratum=p.type==='erratum'
  const label = discussion ? [p.month,p.year].filter(Boolean).join(' ')
    : erratum ? (p.year || 'Erratum')
    : labelFor(p)
  const category=p.category?'<span class="category">'+esc(p.category)+'</span>':''
  const authorPrefix=discussion?'Paper by ':erratum?'Original article by ':''
  const volume=(p.volume||'')+(p.issue?'('+p.issue+')':'')+(p.articleYear?' ('+p.articleYear+')':'')
  const details=discussion?p.location:[volume,p.pages,p.note].filter(Boolean).join(', ')
  const source=discussion?p.conference:p.journal
  const venue=source?'<p class="venue"><strong>'+esc(source)+'</strong>'+
    (details?(discussion?' · ':', ')+esc(details):'')+'</p>':''
  const context=p.context?'<p class="context">'+esc(p.context)+'</p>':''
  const links=[]
  if(p.summary) links.push('<button data-summary aria-expanded="false" aria-controls="summary-'+esc(p.id)+'">Summary</button>')
  if(p.doi) links.push(link('https://doi.org/'+p.doi, p.category==='Book chapter'?'Chapter':'DOI'))
  if(p.pdf) links.push(link(drive(p.pdf),discussion?'Discussion (PDF)':'PDF'))
  if(p.ssrn) links.push(link('https://ssrn.com/abstract='+p.ssrn,'SSRN'))
  if(p.code) links.push(link(drive(p.code),'Replication code'))
  for(const [name,url] of Object.entries(p.links||{})) links.push(link(url,name))
  if(!p.type)links.push('<button data-cite aria-haspopup="dialog">BibTeX</button>')
  const summary=p.summary?'<p class="summary" id="summary-'+esc(p.id)+'" hidden>'+esc(p.summary)+'</p>':''
  return '<article class="entry" id="'+esc(p.id)+'" aria-labelledby="title-'+esc(p.id)+'">'+
    '<div class="label">'+esc(label)+category+'</div><div><h3 id="title-'+esc(p.id)+'">'+title+'</h3>'+
    '<p class="by">'+authorPrefix+esc(names(p.authors.split(', ')))+'</p>'+venue+context+
    (links.length?'<div class="actions">'+links.join('')+'</div>':'')+summary+'</div></article>'
}
function switchSummary(button,open){
  button.setAttribute('aria-expanded', String(open))
  document.getElementById(button.getAttribute('aria-controls')).hidden=!open
  button.textContent=open?'Hide summary':'Summary'
}
if($('#entries')){
  const entries=$('#entries'), input=$('#query'), clear=$('#clear')
  const types={
    articles:'journal articles',working:'working papers',other:'other publications',
    discussions:'conference discussions',erratum:'contributions to errata'
  }
  let group='articles'
  $('.toolbar').hidden=false
  const groupOf=p=>p.type||'articles'
  const sorted=[...papers].sort((a,b)=>{
    const pos=p=>Object.keys(types).indexOf(groupOf(p))
    return pos(a)-pos(b)||Number(!!b.status)-Number(!!a.status)||(b.year||0)-(a.year||0)
  })
  const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
  function display(){
    const query=input.value.trim()
    const data=sorted.filter(p=>query?
      normal(query).split(' ').every(q=>normal([
        p.title,p.authors,p.year,p.status,p.summary,p.journal,p.doi,p.ssrn,types[groupOf(p)],
        p.month,p.conference,p.location,p.articleYear,p.context,p.type,p.note,p.category,p.category && p.category+'s'
      ].join(' ')).includes(q))
      :groupOf(p)===group)
    for(const b of all('[data-type]')) b.setAttribute('aria-pressed',String(!query&&b.dataset.type===group))
    clear.hidden=!query
    entries.innerHTML=data.map(renderEntry).join('')
    $('#result').textContent=query?
      (data.length?data.length+(data.length===1?' result':' results')+' across all research':'No matches. Try a different title, author or keyword.')
      :data.length+' '+types[group]
  }
  function route(){
    const hash=location.hash.slice(1)
    const paper=papers.find(p=>p.id===hash)
    if(hash && !paper && !Object.hasOwn(types,hash) && entries.childElementCount) return
    input.value=''
    group=paper?groupOf(paper):Object.hasOwn(types,hash)?hash:'articles'
    display()
    if(paper){
      const entry=document.getElementById(paper.id)
      const button=entry.querySelector('[data-summary]')
      if(button) switchSummary(button,true)
      requestAnimationFrame(()=>entry.scrollIntoView({block:'center'}))
    }
  }
  all('[data-type]').forEach(b=>b.onclick=()=>{
    const hash='#'+b.dataset.type
    if(location.hash===hash)route()
    else location.hash=hash
  })
  input.addEventListener('input',display)
  clear.onclick=()=>{input.value='';display();input.focus()}
  entries.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    if(button.hasAttribute('data-summary')) switchSummary(button, button.getAttribute('aria-expanded')!=='true')
    if(button.hasAttribute('data-cite')) cite(papers.find(p=>p.id===button.closest('article').id))
  })
  addEventListener('hashchange',route)
  route()
}
