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
    ' kokyyyyyyyyyyyyyyyok',' kkoyyyyyyyyyyyyyyok',' koooooooooooooooook','  kkkkkkkkkkkkkkkkk','   sssssssssssssssss']],
  ['Code review', 80000, 2000, 50, [
    '  kkkkkkkkkkkkkk',' kggggggggggggggk',' kkkkkkkkkkkkkkkk',' kwbbwbbbbwwwwwwk',
    ' kwwwggggwwkkkkkwk',' kwbbwwwwkkbbwwwkk',' kwwwwwwkbwwwwwwbwk',' kwgggggkbwwwwwbwbk',
    ' kwwwwwwkbwwwwbwwbk',' kwbbbbwkbwwwwwwwbk',' kwwwwwwgkkbbbbbkk',' kgggggggggkkkkkkk',
    '  kkkkkkkkkkkkkkkrk','                 krk','                  krk','                   k','  sssssssssssssssssss']],
  ['Business plan', 20000, 20000, 0, [
    '       kkkkkkk','      kgggggggk','      kgkkkkkgk','  kkkkkkkkkkkkkkkkk',
    ' koooooooooooooooook',' kooyyyyyyyyyyyyyook',' koooooooooooooooook',' koooooooooooooooook',
    ' koooooookkkoooooook',' kkkkkkkkyyykkkkkkkk',' krroooookkkooooorrk',' krrooooooooooooorrk',
    ' krrooooooooooooorrk',' krrrrrrrrrrrrrrrrrk','  kkkkkkkkkkkkkkkkk','   sssssssssssssssss']],
  ['Slide deck', 10000, 4000, 25, [
    '         kk',' kkkkkkkkkkkkkkkkkk',' kggggggggggggggggk',' kkkkkkkkkkkkkkkkkk',
    '  kwwwwwwwwwwwwwwk','  kwwbbbwwwkkkkwwk','  kwbbbbwwwwwwwwwk','  kwbbbbrrwggggwwk',
    '  kwbbbbrrwwwwwwwk','  kwwbbrrwwggggwwk','  kwwwwwwwwwwwwwwk',' kkkkkkkkkkkkkkkkkk',
    ' kggggggggggggggggk',' kkkkkkkkkkkkkkkkkk','        kkkk','       kk  kk','      kk    kk','    ssssssssssss']],
  ['Sales report', 10000, 2000, 0, [
    '               kkkkk','               ktttk','                kttk','             kkktktk',
    '            kttkk kk','        kk ktdk','       kttktdk kkkkk','      ktkktdk  krrrk',
    '    kktk  kk   krrrk','   ktdk  kkkkk krrrk','  ktdk   kyyyk krrrk',
    '  kkk    kyyyk krrrk','   kkkkk kyyyk krrrk','   kbbbk kyyyk krrrk',
    '   kbbbk kyyyk krrrk','   kBBBk koook koook',
    ' kkkkkkkkkkkkkkkkkkkk','  ssssssssssssssssssss']],
  ['Meeting notes', 5000, 500, 0, [
    '   kkkkkkkkkkk','  kwwwwwwwwwkgk','  kwbbbbbbbwkggk','  kwwwwwwwwwkkkkk',
    '  kwggggggggwwwgk','  kwwwwwwwwwwwwgk  kk','  kwgggggggwwwwgk krrk',
    '  kwwwwwwwwwwwwgkkyyrk','  kwggggggwwwwwgkyyok','  kwwwwwwwwwwwwkyyok',
    '  kwggggggggwwkyyokk','  kwwwwwwwwwwkyyokgk','  kwgggggwwwkwwokwgk',
    '  kwwwwwwwwkkwkkwwgk','  kggggggggkkggggggk','   kkkkkkkkkkkkkkkk','    ssssssssssssssss']],
  ['Support chat', 2000, 500, 75, [
    '  kkkkkkkkkkkkk',' kbbbbbbbbbbbbbk','kbbbbbbbbbbbbbbbk','kbbbbbbbbbbbbbbbk',
    'kbbwwbbwwbbwwbbbk','kbbwwbbwwbbwwbbbk','kbbbbbbbbbbbbbbbkkk','kbbbbbbbbbbbbbbbkyyk',
    ' kBBBbbBBBBBBBBkyyyyk','  kkbBkkkkkkkkkyyyyyk','  kbBkyyyykkkkkkkkyyk','  kkkwyyyyyyyyyyyyyyk',
    '     kyyyyyyyyyyyyyok','      kooooooooooyok','       kkkkkkkkkkkyk','                  kk','      ssssssssssssss']],
  ['Product copy', 2000, 150, 25, [
    '         kk','       kkyykk','     kkyyywwykk','   kkyyywwyyyyykk',' kkyyywwyyyyyyyyykk',
    'kyyywwyyyyyyyyyyookk','kkywyyyyyyyyyykkook','korkyyyyyyyykkooook','korrkkyyyykkooooook',
    'koorrrokkkooooooook','koooorrrkokoooooook','koooooookoooooooook','koyyooookoooooookkk',
    ' kkoyyookooooookk','   kkyoookoookk','     kkkokokk','        kkk','  sssssssssssssss']],
  ['Email reply', 500, 150, 0, [
    '       kkkk','      kwwwwk','    kkwwwwwwkk','   kowwggggwwok',
    '  kowwwwwwwwwwok',' kwwwggggggggwwwk','kykwwwwwwwwwwwwkyk','kyykwggggggwwwkyyk',
    'kyyykwwwwwwwwkyyyk','kyyyykwwwwwwkyyyyk','kyyyyykkkkkkyyyyyk','kyyykokyyyykokyyyk',
    'kyykooyyyyyyookyyk','kykooyyyyyyyyookyk','kkooooooooooooookk',' kkkkkkkkkkkkkkkk','  ssssssssssssssss']]
]

const number = n => n.toLocaleString('en-US')
// The fourth task value is an optional warm-cache example. Start with no discount.
const reuseReasons = {
  'Web app concept': 'The brief and code may change with every revision. Raise this if you send the same project files each time.',
  'Research brief': 'This assumes the same source documents appear at the start of repeated requests.',
  'Code review': 'This assumes several requests start with the same code and review instructions.',
  'Business plan': 'This assumes fresh business details and changing drafts.',
  'Slide deck': 'This assumes a shared outline or template across slides.',
  'Sales report': 'This assumes a new dataset for each report.',
  'Meeting notes': 'This assumes a fresh transcript for each meeting.',
  'Support chat': 'This assumes most requests start with the same instructions and support documentation.',
  'Product copy': 'This assumes a shared brand guide across products.',
  'Email reply': 'This assumes a different email thread for each reply.'
}
const reuseHelp = byId('reuseHelp')
const reuseTip = byId('reuseTip')
const reuseField = reuseHelp.closest(".reuseField")
let pinned = false
function showReuseTip() {
  reuseTip.hidden = false
  const field = reuseField.getBoundingClientRect()
  reuseTip.classList.toggle('below', field.top < reuseTip.offsetHeight + 8 && innerHeight - field.bottom > field.top)
}
function hideReuseTip() {
  pinned = false
  reuseTip.hidden = true
}
reuseHelp.onpointerenter = event => {
  if (event.pointerType === 'mouse') showReuseTip()
}
reuseHelp.onfocus = showReuseTip
reuseHelp.onclick = () => {
  pinned = !pinned
  if (pinned) showReuseTip()
  else hideReuseTip()
}
reuseHelp.onblur = hideReuseTip
reuseField.onpointerleave = () => {
  if (!pinned && document.activeElement !== reuseHelp) hideReuseTip()
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideReuseTip()
})
document.addEventListener('pointerdown', event => {
  if (event.target !== reuseHelp && !reuseTip.contains(event.target)) hideReuseTip()
})

const baseFields = ['input','output','cached'].map(byId)
const quantityField = byId('quantity')
const duration = byId('duration')
const intensity = byId('intensity')
const overrides = new Map()
let selectedTask

for (const value of [0,25,50,75,100]) byId('cached').add(new Option(value+'%', value))
for (const value of [1,10,100,1000,10000]) quantityField.add(new Option(number(value), value))
quantityField.onchange = render

function defaults() {
  return [selectedTask[1],selectedTask[2],0]
}
function currentValues() {
  return overrides.get(selectedTask) ?? defaults()
}
function showBase() {
  byId('validation').hidden = true
  const [name,,,example] = selectedTask
  byId('reuseDefault').textContent = name + (example ? ' · ' + example + '% example' : ' · 0% by default')
  byId('reuseReason').textContent = reuseReasons[name]
  const values = currentValues()
  baseFields.forEach((field,i) => { field.value = values[i] })
  render()
}
for (const field of baseFields) {
  field.oninput = () => {
    const valid = baseFields.every(item => item.validity.valid)
    byId('validation').hidden = valid
    if (!valid) return
    const values = baseFields.map(item => +item.value)
    if (defaults().every((value,i) => value === values[i])) overrides.delete(selectedTask)
    else overrides.set(selectedTask, values)
    render()
  }
  field.onblur = () => {
    if (!field.validity.valid) showBase()
  }
}
byId('reset').onclick = () => {
  overrides.delete(selectedTask)
  showBase()
}

function selectButton(group, selected) {
  for (const button of group.children) button.setAttribute('aria-pressed', button === selected)
}
function choice(group) {
  return +group.querySelector('[aria-pressed=true]').value
}
for (const group of [duration,intensity]) {
  selectButton(group, group.children[1])
  for (const button of group.children) {
    button.onclick = () => {
      selectButton(group, button)
      render()
    }
  }
}
tasks.forEach(task => {
  const [name,,,,art] = task
  const button = element('button', name)
  button.prepend(picture(art))
  button.onclick = () => {
    selectedTask = task
    selectButton(rail, button)
    showBase()
  }
  byId('tasks').append(button)
})
const rail = byId('tasks')
function syncArrows() {
  byId('back').disabled = rail.scrollLeft < 1
  byId('next').disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1
}
function moveRail(direction) {
  const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft
  rail.scrollBy({left:direction * step * Math.max(1,Math.floor(rail.clientWidth / step))})
}
byId('back').onclick = () => moveRail(-1)
byId('next').onclick = () => moveRail(1)
rail.onscroll = syncArrows
new ResizeObserver(syncArrows).observe(rail)

const vendors = {
  amazon:'Amazon', anthropic:'Anthropic', deepseek:'DeepSeek', google:'Google',
  'meta-ai':'Meta', minimax:'MiniMax', mistral:'Mistral', 'moonshot-ai':'Moonshot AI',
  openai:'OpenAI', qwen:'Qwen', typesafe:'Typesafe', xai:'xAI'
}
const groups = [
  ['anthropic','claude',['Fable','Opus','Sonnet','Haiku','Mythos']],
  ['openai','openai',['Astra','Sol','Terra','Luna','Cyber']],
  ['google','gemini',['Argon','Carbon','Neon','Hydrogen','Pro','Flash','Flash-Lite']],
  ['meta-ai','meta',['Wonder','Spark','Ember','Spark Contributor']]
]
let models = [], pairs = [], view = 0
const scoresByTask = new Map(tasks.map(task => [task,new Map()]))
const results = byId('results')
const money = n => '$' + n.toLocaleString('en-US', {
  minimumFractionDigits:2, maximumFractionDigits:n>=1 || !n ? 2 : Math.min(9, Math.max(2, 3-Math.floor(Math.log10(n))))
})
const nameOf = m => m.name.replace(/ ≤\d+k$/, '')
function cost(m, input, output, cached) {
  return ((input-cached)*m.input + cached*(m.input_cached ?? m.input) + output*m.output)/1e6
}
// Match display names because the feed uses both dots and dashes in version IDs.
function makePairs() {
  return groups.map(([vendor,,lines]) => {
    const families = []
    for (const line of lines) {
      const versions = new Map()
      for (const m of models) {
        if (m.vendor!==vendor) continue
        const version = nameOf(m).match(/\d+(?:\.\d+)?/)?.[0]
        if (!version) continue
        const family = nameOf(m).replace(/^(Claude |GPT-|Gemini |Muse )/,'')
          .replace(version,'').replace(/ Preview$/,'').trim().replace(/ +/g,' ').replace('Flash Lite','Flash-Lite')
        if (family === line) versions.set(version,m)
      }
      if (!versions.size) continue
      const choices = [...versions.keys()].sort((a,b)=>b.localeCompare(a,'en',{numeric:true}))
      families.push({line,versions,choices,selected:choices.slice(0,2)})
    }
    return {vendor,families}
  })
}
function bar(value, max, previous=false) {
  const track = element('div',null,'track')
  const fill = element('div',null,previous?'bar previous':'bar')
  fill.style.width = (max ? 100*value/max : 0) + '%'
  track.append(fill)
  return track
}
const logos = new Map(groups.map(([vendor,icon])=>[vendor,icon]))
const collapsed = new Set()
function addLogo(target,vendor) {
  if (!logos.has(vendor)) return
  const logo = element('img')
  logo.src = './'+logos.get(vendor)+'.svg'
  logo.alt = ''
  target.prepend(logo)
}

function vendorGroup(vendor,name) {
  const key = view+'-'+vendor
  const group = element('details')
  const heading = element('summary',name)
  addLogo(heading,vendor)
  group.append(heading)
  group.open = !collapsed.has(key)
  group.ontoggle = () => {
    if (!group.isConnected) return
    if (group.open) collapsed.delete(key)
    else collapsed.add(key)
  }
  results.append(group)
  return group
}

function generations(price) {
  const maxima = pairs.map(({families})=>Math.max(0,...families.flatMap(
    family=>family.selected.map(v=>price(family.versions.get(v))))))
  const shared = Math.max(...maxima)
  for (const [index,{vendor,families}] of pairs.entries()) {
    const scale = byId('baseline').checked ? shared : maxima[index]
    const block = vendorGroup(vendor,vendor==='google'?'Gemini':vendors[vendor])
    block.firstChild.append(element('small','Scale to '+money(scale)))
    if (!families.length) block.append(element('p','No matching versions listed.'))
    for (const {line,versions,choices,selected} of families) {
      const row = element('div',null,'pair')
      const label = element('div',line)
      if (selected.length===2) {
        const [current,prior] = selected.map(v=>price(versions.get(v)))
        const delta = prior ? 100*(current/prior-1) : null
        label.append(element('small',delta===null?'—':delta===0?'Same':(delta>0?'+':'−')+Number(Math.abs(delta).toPrecision(3))+'%'))
      }
      const lines = element('div')
      selected.forEach((v,j)=>{
        const item = element('div',null,'version')
        const value = price(versions.get(v))
        let control = element('span',v)
        if (choices.length>1) {
          control = element('select')
          control.setAttribute('aria-label',line+(j?' baseline version':' comparison version'))
          for (const version of choices) control.add(new Option(version,version,false,version===v))
          control.onchange = () => {
            const other = 1-j
            if (selected[other]===control.value) selected[other]=v
            selected[j]=control.value
            render()
            results.querySelector('[aria-label="'+control.getAttribute('aria-label')+'"]').focus()
          }
        }
        item.append(control,bar(value,scale,j),element('b',money(value)))
        lines.append(item)
      })
      row.append(label,lines)
      block.append(row)
    }
  }
}
function list(price,total) {
  const scores = scoresByTask.get(selectedTask)
  const quality = view===2
  const query = byId('search').value.trim().toLowerCase()
  const matches = models.filter(m=>[m.vendor,vendors[m.vendor],m.name,m.id].join(' ').toLowerCase().includes(query))
  if (!quality) {
    const prices = matches.map(price)
    const low = Math.min(...prices)
    const high = Math.max(...prices)
    const range = !prices.length ? 'No matches' : low === high ? money(low) : money(low) + ' to ' + money(high)
    byId('summary').textContent = 'USD for ' + total + ' · ' + matches.length + (matches.length === 1 ? ' model' : ' models') + ' · ' + range
  }
  const adjusted = m => scores.get(m.id) ? price(m)*10/scores.get(m.id) : null
  const rank = m => scores.get(m.id) ? 0 : scores.has(m.id) ? 1 : 2
  const ordering = byId('sort').selectedIndex
  const grouped = byId('group').checked
  const vendorName = m => vendors[m.vendor] ?? m.vendor
  matches.sort((a,b) => {
    if (grouped && a.vendor!==b.vendor) return vendorName(a).localeCompare(vendorName(b))
    if (ordering===2) return a.name.localeCompare(b.name)
    if (quality && rank(a)!==rank(b)) return rank(a)-rank(b)
    const value = m => quality ? adjusted(m) ?? price(m) : price(m)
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
    const bulk = element('select')
    bulk.id = 'bulk'
    bulk.setAttribute('aria-label','Set usable results out of ten for every model')
    const values = new Set(models.map(m=>scores.get(m.id)))
    const common = values.size===1 ? scores.get(models[0].id) : undefined
    bulk.add(new Option(values.size>1 ? 'Usable · Mixed' : 'Usable / 10',''))
    bulk.options[0].disabled = true
    for (let i=0;i<=10;i++) bulk.add(new Option('Usable · '+i+'/10',i,false,common===i))
    bulk.add(new Option('Clear all','clear'))
    bulk.onchange = () => {
      scores.clear()
      if (bulk.value!=='clear') {
        for (const model of models) scores.set(model.id,+bulk.value)
      }
      render()
      byId('bulk').focus()
    }
    head.append(element('span','Model'),element('span','Base cost'),bulk,element('span','Adjusted'))
    results.append(head)
  }
  let container = results
  let previousVendor
  for (const m of matches) {
    if (grouped && m.vendor!==previousVendor) {
      container = vendorGroup(m.vendor,vendorName(m))
      previousVendor=m.vendor
    }
    const row = element('div',null,quality?'quality':'line single')
    const label = element('span',nameOf(m))
    if (!grouped) {
      const vendor = element('small',vendorName(m),'vendor')
      addLogo(vendor,m.vendor)
      label.append(vendor)
    }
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
    container.append(row)
  }
}
function render() {
  const [name] = selectedTask
  const [baseInput,baseOutput,percent] = currentValues()
  const quantity = +quantityField.value
  const minutes = choice(duration)
  const timeFactor = minutes / 30
  const factor = choice(intensity)
  const scale = base => Math.max(1, Math.round(base * timeFactor * factor))
  const input = scale(baseInput)
  const output = scale(baseOutput)
  const cached = Math.round(input*percent/100)
  const price = m => cost(m,input,output,cached)*quantity

  byId('custom').hidden = byId('reset').hidden = !overrides.has(selectedTask)
  byId('lengthHint').textContent = 'Assumes a steady pace (' + timeFactor + '× the 30 min budget).'
  byId('intensityHint').textContent = {
    0.5:'Quick questions and small edits (0.5×).',
    1:'Drafting and revising (1×).',
    2:'Debugging or working across files (2×).'
  }[factor]
  byId('usage').textContent = (overrides.has(selectedTask) ? 'Custom estimate' : 'Sample estimate') + ' per session · ' + number(input) + ' input tokens' + (percent ? ' (' + percent + '% cached)' : '') + ' + ' + number(output) + ' output tokens'
  byId('baseTitle').textContent = name + ' · Starting values for 30 min at moderate intensity'
  for (const cell of document.querySelectorAll('.lengthMath')) cell.textContent = '× ' + timeFactor
  for (const cell of document.querySelectorAll('.intensityMath')) cell.textContent = '× ' + factor
  byId('baseIn').textContent = number(baseInput)
  byId('baseOut').textContent = number(baseOutput)
  byId('totalIn').textContent = number(input)
  byId('totalOut').textContent = number(output)
  byId('budget').textContent = number(cached) + ' of ' + number(input) + ' input tokens reused per session. Prices cover ' + (quantity === 1 ? 'one session.' : number(quantity) + ' sessions.')
  if (!models.length) {
    for (const id of ['summary','baselineControl','filters']) byId(id).hidden = true
    return
  }
  byId('summary').hidden = false
  const total = quantity===1?'one session':number(quantity)+' sessions'
  if (view === 0) byId('summary').textContent = 'USD for ' + total + (byId('baseline').checked ? '' : ' · Each provider has its own scale')
  if (view === 2) byId('summary').textContent = name + ' · Your scores out of 10. Adjusted cost assumes equal-cost retries for ' + total + '. The header sets all models, including hidden ones.'
  byId('baselineControl').hidden = view!==0
  byId('filters').hidden = view===0
  results.replaceChildren()
  if (!view) generations(price)
  else list(price,total)
  byId('note').textContent = [
    'Each line starts with its two newest listed versions. Change a version to compare older releases. A single bar means only one version is listed.',
    'The range covers matching models. Turn off Group by vendor to sort across all providers.',
    'Scores stay with this task until reload. Zero usable results gives no retry estimate.'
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
byId('help').onclick = () => byId('guide').showModal()
byId('search').oninput = render
byId('sort').onchange = render
byId('group').onchange = render
byId('baseline').onchange = render

const endpoint = 'https://www.llm-prices.com/current-v1.json'
async function loadPrices() {
  const retry = byId('retry')
  retry.hidden = true
  byId('status').textContent = 'Loading prices…'
  try {
    const response = await fetch(endpoint,{signal:AbortSignal.timeout(8000)})
    if (!response.ok) throw new Error('Price feed unavailable')
    const {prices,updated_at} = await response.json()
    const rows = prices.filter(m=>typeof m?.id==='string' && typeof m.name==='string'
      && typeof m.vendor==='string' && !/image/i.test(m.id)
      && (m.input_cached == null || Number.isFinite(m.input_cached))
      && !/>\s*\d+k/i.test(m.name) && Number.isFinite(m.input) && Number.isFinite(m.output))
    if (!rows.length) throw new Error('No text rates available')
    models = [...new Map(rows.map(m=>[m.id,m])).values()]
    byId('source').textContent = updated_at ? 'Rates dated '+updated_at+' · ' : ''
  } catch {
    byId('status').textContent = 'We couldn’t load prices from LLM Prices. Your settings will stay in place while you try again.'
    retry.hidden = false
    return
  }
  pairs = makePairs()
  byId('availability').hidden = true
  results.hidden = false
  render()
}
byId('retry').onclick = loadPrices
rail.firstElementChild.click()
loadPrices()
