const byId = id => document.getElementById(id)
function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text != null) node.textContent = text
  if (className) node.className = className
  return node
}

// Small pixel illustrations drawn on a common grid.
const colors = { k:'#292926', w:'#fffef6', g:'#b5bcc4', b:'#6596e8', B:'#3458a3',
  y:'#ffd35b', o:'#ed892d', r:'#fc623b', t:'#62b597', d:'#28745e', s:'#e3e1da' }
function picture(rows) {
  const canvas = element('canvas')
  canvas.width = 26
  canvas.height = 20
  canvas.setAttribute('aria-hidden', 'true')
  const ctx = canvas.getContext('2d')
  const x = Math.floor((26 - Math.max(...rows.map(r => r.length))) / 2)
  rows.forEach((row, i) => [...row].forEach((key, j) => {
    if (!colors[key]) return
    ctx.fillStyle = colors[key]
    ctx.fillRect(x+j, 19-rows.length+i, 1, 1)
  }))
  return canvas
}

const tasks = [
  ['Email reply', 500, 150, 0, [
    '       kkkk','      kwwwwk','    kkwwwwwwkk','   kowwggggwwok',
    '  kowwwwwwwwwwok',' kwwwggggggggwwwk','kykwwwwwwwwwwwwkyk','kyykwggggggwwwkyyk',
    'kyyykwwwwwwwwkyyyk','kyyyykwwwwwwkyyyyk','kyyyyykkkkkkyyyyyk','kyyykokyyyykokyyyk',
    'kyykooyyyyyyookyyk','kykooyyyyyyyyookyk','kkooooooooooooookk',' kkkkkkkkkkkkkkkk','  ssssssssssssssss']],
  ['Meeting notes', 5000, 500, 0, [
    '   kkkkkkkkkkk','  kwwwwwwwwwkgk','  kwbbbbbbbwkggk','  kwwwwwwwwwkkkkk',
    '  kwggggggggwwwgk','  kwwwwwwwwwwwwgk  kk','  kwgggggggwwwwgk krrk',
    '  kwwwwwwwwwwwwgkkyyrk','  kwggggggwwwwwgkyyok','  kwwwwwwwwwwwwkyyok',
    '  kwggggggggwwkyyokk','  kwwwwwwwwwwkyyokgk','  kwgggggwwwkwwokwgk',
    '  kwwwwwwwwkkwkkwwgk','  kggggggggkkggggggk','   kkkkkkkkkkkkkkkk','    ssssssssssssssss']],
  ['Sales report', 10000, 2000, 0, [
    '               kkkkk','               ktttk','                kttk','             kkktktk',
    '            kttkk kk','        kk ktdk','       kttktdk kkkkk','      ktkktdk  krrrk',
    '    kktk  kk   krrrk','   ktdk  kkkkk krrrk','  ktdk   kyyyk krrrk',
    '  kkk    kyyyk krrrk','   kkkkk kyyyk krrrk','   kbbbk kyyyk krrrk',
    '   kbbbk kyyyk krrrk','   kBBBk koook koook',
    ' kkkkkkkkkkkkkkkkkkkk','  ssssssssssssssssssss']],
  ['Web app concept', 20000, 8000, 0, [
    '   kkkkkkkkkkkkkkkkkk','  kggggggggggggggggggk','  kgkkkkkkkkkkkkkkkkgk',
    '  kgkrrryyyyyyyyyyykgk','  kgkkkkkkkkkkkkkkkkgk','  kgkbbbbbbbbbbbbbbkgk',
    '  kgkbbbbbbwbbbbbbbkgk','  kgkbbbwbbwbbbwbbbkgk','  kgkbbwbbwbbbbbwbbkgk',
    '  kgkbbbwbbwbbbwbbbkgk','  kgkbbbbbwbbbbbbbbkgk','  kgkBBBBBBBBBBBBBBkgk',
    '  kgkkkkkkkkkkkkkkkkgk','  kggggggggggggggggggk','kkkkkkkkkkkkkkkkkkkkkkkk',
    'kwwwwwwwwggggggwwwwwwwwk',' kkkkkkkkkkkkkkkkkkkkkk','  ssssssssssssssssssssss']],
  ['Research brief', 80000, 4000, 50, [
    '  kkkkkkk',' kyyyyyyyk kkkkkkk',' kyyyyyyyykwwwwwwwk',' kkkkkkkkkwgggggwwkk',
    ' koookwwwwwwwwwwwwkwk',' koookwgggggggggwwkwk',' koookwwwwwwwwwwwwkwk',
    ' koookkkkkkkkkkkkkkkkkk',' kookyyyyyyyyyyyyyyyyyk',' kookywwwwyyyyyyyyyyyok',
    ' kookyyyyyyyyyyyyyyyok',' kokyyyyyyyyyyyyyyyyok',' kokyyyyyyyyyyyyyyyok',
    ' kokyyyyyyyyyyyyyyyok',' kkoyyyyyyyyyyyyyyok',' koooooooooooooooook','  kkkkkkkkkkkkkkkkk','   sssssssssssssssss']]
]

const fields = ['input','output','cached','quantity'].map(byId)
const options = [
  {500:'Short email', 2000:'Project brief', 5000:'Transcript', 10000:'Report', 20000:'Project files', 80000:'Document library'},
  {150:'Quick reply', 500:'One page', 2000:'Short report', 4000:'Detailed brief', 8000:'Prototype code', 20000:'Full draft & edits'},
  {0:'None', 25:'Instructions', 50:'Shared context', 75:'Mostly shared', 100:'Same prompt'},
  {1:'One task', 10:'Small team', 100:'Department', 1000:'Company', 10000:'Large rollout'}
]
const number = n => n.toLocaleString('en-US')
fields.forEach((field,i) => {
  for (const [value,label] of Object.entries(options[i])) {
    field.add(new Option(label + ' · ' + number(+value) + (i===2?'%':''), value))
  }
  field.onchange = () => { updateTask(); render() }
})
tasks.forEach(([name,input,output,cached,art]) => {
  const button = element('button', name)
  button.prepend(picture(art))
  button.onclick = () => {
    fields[0].value = input
    fields[1].value = output
    fields[2].value = cached
    updateTask()
    render()
  }
  byId('tasks').append(button)
})
function updateTask() {
  tasks.forEach((task,i) => {
    const match = fields.slice(0,3).every((field,j) => +field.value === task[j+1])
    byId('tasks').children[i].setAttribute('aria-pressed', match)
  })
}
const groups = [
  ['Anthropic','claude','anthropic',/^claude-opus-\d/],
  ['OpenAI','openai','openai',/^gpt-\d+(\.\d+)?-astra$/],
  ['Gemini','gemini','google',/^gemini-\d+(\.\d+)?-(argon|flash)$/],
  ['Meta','meta','meta-ai',/^muse-spark-\d+(\.\d+)?$/]
]
let models = [], pairs = [], view = 0
const scores = new Map()
const results = byId('results')
const money = n => '$' + n.toLocaleString('en-US', {
  minimumFractionDigits:2, maximumFractionDigits:n>=1 || !n ? 2 : Math.min(9, Math.max(2, 3-Math.floor(Math.log10(n))))
})
const nameOf = m => m.name.replace(/ ≤\d+k$/, '')
function cost(m, input, output, cached) {
  return ((input-cached)*m.input + cached*(m.input_cached ?? m.input) + output*m.output)/1e6
}
function makePairs() {
  return groups.map(([provider,icon,vendor,pattern],i) => {
    const choices = models.filter(m => m.vendor===vendor && (vendor!=='google'||m.id.startsWith('gemini')))
    const latest = choices.filter(m => pattern.test(m.id))
      .sort((a,b) => b.id.localeCompare(a.id,'en',{numeric:true}))
    const selected = [0,1].map(j => choices.find(m=>m.id===pairs[i]?.selected[j]?.id) ?? latest[j])
    return {provider, icon, choices, selected}
  })
}
function bar(value, max, previous=false) {
  const track = element('div',null,'track')
  const fill = element('div',null,previous?'bar previous':'bar')
  fill.style.width = (max ? 100*value/max : 0) + '%'
  track.append(fill)
  return track
}
function generations(price) {
  const max = Math.max(...pairs.flatMap(p=>p.selected.filter(Boolean).map(price)))
  for (const {provider,icon,choices,selected} of pairs) {
    const row = element('div',null,'pair')
    const brand = element('strong',provider)
    const logo = element('img')
    logo.src = './'+icon+'.svg'
    logo.alt = ''
    brand.prepend(logo)
    row.append(brand)
    selected.forEach((model,j)=>{
      const line = element('div',null,'line')
      const select = element('select')
      select.setAttribute('aria-label', provider + (j?' baseline model':' comparison model'))
      if (!model) select.add(new Option('Choose model',''))
      choices.forEach(m=>select.add(new Option(nameOf(m),m.id,false,m===model)))
      select.onchange = () => {
        selected[j] = choices.find(m=>m.id===select.value)
        render()
      }
      line.append(select, bar(model?price(model):0,max,j), element('b',model?money(price(model)):'—'))
      row.append(line)
    })
    const [current,prior] = selected
    const delta = prior && current && price(prior) ? 100*(price(current)/price(prior)-1) : null
    const change = delta===null?'—':delta===0?'Same':(delta>0?'+':'−')+Number(Math.abs(delta).toPrecision(3))+'%'
    const difference = element('span',change,'change')
    if (provider==='Gemini' && current?.id.includes('argon') && prior?.id.includes('flash')) {
      difference.append(element('small','Cross-tier'))
    }
    row.append(difference)
    results.append(row)
  }
}
function list(price) {
  const quality = view===2
  const query = byId('search').value.trim().toLowerCase()
  const matches = models.filter(m=>(m.vendor+' '+m.name+' '+m.id).toLowerCase().includes(query))
  const adjusted = m => price(m)*10/scores.get(m.id)
  const ordering = byId('sort').selectedIndex
  matches.sort((a,b) => {
    if (ordering===2) return a.name.localeCompare(b.name)
    if (quality && scores.has(a.id)!==scores.has(b.id)) return scores.has(a.id)?-1:1
    const value = m => quality && scores.has(m.id) ? adjusted(m) : price(m)
    return (value(a)-value(b))*(ordering===1?-1:1)
  })
  if (!matches.length) {
    results.append(element('p','No matching models. Try another name.'))
    return
  }
  const max = Math.max(...matches.map(price))
  const bestScale = Math.max(0,...matches.filter(m=>scores.get(m.id)).map(adjusted))
  if (quality) {
    const head = element('div',null,'quality headings')
    head.append(...['Model','Base cost','Usable / 10','Adjusted'].map(t=>element('span',t)))
    results.append(head)
  }
  for (const m of matches) {
    const row = element('div',null,quality?'quality':'line single')
    const label = element('span',nameOf(m))
    label.append(element('small',m.vendor))
    row.append(label)
    if (!quality) row.append(bar(price(m),max))
    row.append(element('b',money(price(m))))
    if (quality) {
      const select = element('select')
      select.setAttribute('aria-label',nameOf(m)+' usable results out of ten')
      select.add(new Option('—',''))
      for(let i=0;i<=10;i++) select.add(new Option(i,i,false,scores.get(m.id)===i))
      select.onchange = () => {
        if (select.value==='') scores.delete(m.id)
        else scores.set(m.id,+select.value)
        render()
        document.getElementById(select.id).focus()
      }
      select.id = "score-" + m.id
      const score = scores.get(m.id)
      row.append(select, element('b',score == null ? '—' : score ? money(adjusted(m)) : 'No hits'))
      if (score) row.append(bar(adjusted(m),bestScale))
    }
    results.append(row)
  }
}
function render() {
  const [input,output,percent,quantity] = fields.map(field=>+field.value)
  const cached = input*percent/100
  const price = m => cost(m,input,output,cached)*quantity
  byId('budget').textContent = number(input)+' input tokens ('+number(cached)+' cached) + '+number(output)+' output tokens per task'
  const total = quantity===1?'one task':number(quantity)+' tasks'
  byId('summary').textContent = [
    'USD for '+total+' · First model compared with the second',
    'USD for '+total+' · '+models.length+' standard text rates · '+money(models.reduce((sum,m)=>sum+price(m),0))+' to run this workload on every model',
    'How many of 10 attempts would you use? Enter your test results to estimate the cost of getting '+total+' accepted, including retries.'
  ][view]
  byId('filters').hidden = view===0
  results.replaceChildren()
  if (!models.length) return
  if (!view) generations(price)
  else list(price)
  byId('note').textContent = [
    'Starting pairs use the two latest listed versions of Opus, Astra and Spark. Gemini compares 4 Argon with 3.8 Flash across tiers. Choose any name to swap models.',
    'Standard text rates only. Image pricing and long-context surcharges are excluded.',
    'Test scores stay in this tab until reload. Scored models sort first. No hits means there’s no usable result to price.'
  ][view]
}
Array.from(byId('views').children).forEach((button,i)=>{
  button.onclick = () => {
    byId('views').children[view].setAttribute('aria-pressed',false)
    view=i
    button.setAttribute('aria-pressed',true)
    render()
  }
})
byId('help').onclick = () => byId('about').showModal()
byId('search').oninput = render
byId('sort').onchange = render

const endpoint = 'https://www.llm-prices.com/current-v1.json'
async function loadPrices() {
  byId('retry').hidden = true
  for (const url of [endpoint,'./prices.json']) {
    try {
      const response = await fetch(url,{signal:AbortSignal.timeout(6000)})
      if (!response.ok) continue
      const {prices,updated_at} = await response.json()
      const rows = prices.filter(m=>typeof m?.id==='string' && typeof m.name==='string'
        && typeof m.vendor==='string' && !/image/i.test(m.id)
        && (m.input_cached == null || Number.isFinite(m.input_cached))
        && !/>\s*\d+k/i.test(m.name) && Number.isFinite(m.input) && Number.isFinite(m.output))
      if (!rows.length) continue
      models = [...new Map(rows.map(m=>[m.id,m])).values()]
      pairs = makePairs()
      const link = element('a','LLM Prices ↗')
      link.href = endpoint
      byId('source').replaceChildren(url===endpoint?'Rates dated ':'Offline snapshot · ',updated_at,' · ',link)
      byId('retry').hidden = url===endpoint
    } catch { continue }
    render()
    return
  }
  byId('source').textContent = 'Prices unavailable. Check your connection.'
  byId('retry').hidden = false
}
byId('retry').onclick = loadPrices
byId('tasks').children[3].click()
loadPrices()
