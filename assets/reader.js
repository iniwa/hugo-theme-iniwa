// [new] Progressive enhancements for the two static sites
(() => {
  const $ = s => document.querySelector(s)
  const all = s => Array.from(document.querySelectorAll(s))
  const track = name => {
    window.gtag?.('event', name)
    window.umami?.track?.(name)
  }
  const peer = document.body.dataset.peer
  const os = matchMedia('(prefers-color-scheme: dark)')
  let mode = ''
  try { mode = localStorage.appearance || '' } catch {}
  function paint() {
    document.documentElement.classList.toggle('dark', mode ? mode === 'dark' : os.matches)
    $('#mode').title = '配色切替 · ' + (mode || 'OS')
  }
  $('#mode').onclick = () => {
    mode = mode === 'light' ? 'dark' : mode === 'dark' ? '' : 'light'
    try { localStorage.appearance = mode } catch {}
    paint()
  }
  paint()
  os.onchange = paint
  $('#toggle').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#menu').classList.toggle('open'))
  document.addEventListener('click', e => {
    const link = e.target.closest('a')
    if (!link) return
    $('#menu').classList.remove('open')
    $('#toggle').setAttribute('aria-expanded', 'false')
    if (link.dataset.event) track(link.dataset.event)
    else if (link.origin === peer) track('peer')
    else if (link.hostname === 'github.com') track('github')
    else if (link.hostname.endsWith('.twitch.tv')) track('twitch')
  })
  const filters = all('[data-filter]')
  filters.forEach(b => b.onclick = () => {
    filters.forEach(x => x.setAttribute('aria-pressed', x === b))
    let count = 0
    all('[data-group]').forEach(row => {
      row.hidden = b.dataset.filter === 'すべて' ? ++count > 5 : row.dataset.group !== b.dataset.filter
    })
  })
  filters[0]?.click()
  const norm = s => s.normalize('NFKC').toLowerCase()
  all('[data-tag]').forEach(b => b.onclick = () => {
    b.setAttribute('aria-pressed', b.getAttribute("aria-pressed") !== 'true')
    const selected = all('[data-tag][aria-pressed=true]').map(x => norm(x.dataset.tag))
    let count = 0
    all('.li[data-tags]').forEach(row => {
      const tags = (JSON.parse(row.dataset.tags) || []).map(norm)
      row.hidden = !selected.every(t => tags.includes(t))
      if (!row.hidden) count++
    })
    $('#count').textContent = count + ' 件'
  })
  async function json(url) {
    const r = await fetch(url, {credentials:'omit', signal:AbortSignal.timeout(4500)})
    if (!r.ok) throw Error()
    return r.json()
  }
  function destination(base, path) {
    const u = new URL(path, base)
    if (u.origin === base) return u.href
    throw Error()
  }
  json(peer + '/latest.json').then(data => {
    const a = $('.peer a')
    a.href = destination(peer, data.url)
    a.append('　' + data.title)
  }).catch(() => {})
  const stream = $('.stream')
  if (stream?.dataset.status) json(stream.dataset.status).then(d => {
    if (d.live === true) stream.querySelector('span').textContent = '● 配信中　視聴する ↗'
  }).catch(() => {})
  const dialog = $('#search'), input = $('#search input'), cross = $('#search [type=checkbox]')
  const cache = new Map()
  let version = 0, timer
  async function search() {
    const id = ++version
    const words = norm(input.value.trim()).split(/\s+/)
    const results = $('#results')
    const status = $('#search small')
    results.replaceChildren()
    status.textContent = '検索中…'
    let failed = false
    for (const base of cross.checked ? [location.origin, peer] : [location.origin]) {
      try {
        if (!cache.has(base)) cache.set(base, json(base + '/index.json'))
        const rows = await cache.get(base)
        if (version !== id) return
        for (const row of rows) {
          const text = norm(row.title + ' ' + row.text)
          if (!words.every(w => text.includes(w))) continue
          const a = document.createElement('a')
          a.href = destination(base, row.url)
          a.className = 'row'
          a.textContent = (base === peer ? '↗ ' : '') + row.title
          results.append(a)
        }
      } catch {
        cache.delete(base)
        failed = true
      }
    }
    if (id !== version) return
    status.textContent = results.childElementCount + ' 件' + (failed ? ' · 一部の検索データを取得できません' : '')
    if (!failed && !results.childElementCount) track('search_empty')
  }
  function open(query) {
    if (typeof query === 'string') input.value = query
    dialog.showModal()
    track('search')
    search()
  }
  $('#find').onclick = () => open()
  all('[data-query]').forEach(b => b.onclick = () => open(b.dataset.query))
  input.oninput = () => {clearTimeout(timer); timer = setTimeout(search, 180)}
  cross.onchange = search
  $('#clear').onclick = () => {input.value = ''; search(); input.focus()}
  if (new URLSearchParams(location.search).has('ads')) all('.preview-ad').forEach(el => el.hidden = false)
  const body = $('.article-body')
  if (!body) return
  const middle = $('article [data-placement=middle],article [data-preview=middle]')
  if (middle) {
    const headings = body.querySelectorAll('h2')
    if (headings.length > 1) headings[Math.floor(headings.length/2)].before(middle)
    else middle.remove()
  }
  const toc = $('.toc')
  const narrow = matchMedia('(max-width: 1000px)')
  function move() {
    if (!toc || !$('aside')) return
    if (narrow.matches) body.before(toc)
    else $('aside').prepend(toc)
  }
  move()
  narrow.onchange = move
  const anchors = all('.toc a').map(a => [a,document.getElementById(decodeURIComponent(a.hash.slice(1)))])
  let reached = false
  function progress() {
    const rect = body.getBoundingClientRect()
    $('progress').value = (innerHeight - rect.top) / Math.max(rect.height,1)
    if (!reached && $('progress').value >= .75) {track('article_scroll_75'); reached = true}
    const active = anchors.filter(([,h]) => h && h.getBoundingClientRect().top <= 90).at(-1)
    anchors.forEach(([a]) => a.classList.toggle('active', a === active?.[0]))
  }
  window.addEventListener('scroll',progress,{passive:true})
  progress()
  all('.article-body pre').forEach(pre => {
    if (pre.querySelector('.ln') && !pre.querySelector('.cl')) return
    const b = document.createElement('button')
    b.textContent = 'コードをコピー'
    b.onclick = async () => {
      try {await navigator.clipboard.writeText(pre.innerText); b.textContent = 'コピーしました'}
      catch {b.textContent = 'コピーできませんでした'}
    }
    pre.before(b)
  })
  all('.tabs').forEach(group => {
    const tabs = Array.from(group.querySelectorAll('.tab'))
    const bar = document.createElement('div')
    bar.className = 'filters'
    group.prepend(bar)
    tabs.forEach(tab => {
      const b = document.createElement('button')
      b.textContent = tab.querySelector('summary').textContent
      b.onclick = () => tabs.forEach((x,i) => {
        x.hidden = tab !== x
        x.open = tab === x
        bar.children[i].setAttribute('aria-pressed', x.open)
      })
      bar.append(b)
    })
    bar.firstChild?.click()
  })
  const viewer = $('#viewer'), target = $('#viewer img')
  const pics = all('.sn img').filter(im => !im.closest('a') || im.closest('.img-view') || /\.(png|jpe?g|gif|webp|avif)$/i.test(im.closest('a').pathname))
  let index = 0, start
  function show(i) {
    index = (i + pics.length) % pics.length
    viewer.classList.remove('zoom')
    const im = pics[index]
    target.src = im.closest('a')?.href || im.currentSrc || im.src
    target.alt = im.alt
    $('#viewer small').textContent = (index+1)+' / '+pics.length+'　'+im.alt
    if (!viewer.open) viewer.showModal()
  }
  pics.forEach((im,i) => {
    im.onclick = e => {e.preventDefault(); show(i)}
    if (!im.closest('a')) {
      im.tabIndex = 0
      im.onkeydown = e => {if (e.key === 'Enter') show(i)}
    } else im.closest('a').onclick = e => {e.preventDefault();show(i)}
  })
  const buttons = all('#viewer button')
  buttons[0].onclick = () => show(index-1)
  buttons[1].onclick = () => viewer.classList.toggle('zoom')
  buttons[2].onclick = () => show(index+1)
  buttons[3].onclick = () => viewer.close()
  viewer.ontouchstart = e => start = e.touches[0].clientX
  viewer.ontouchend = e => {
    const dx = e.changedTouches[0].clientX-start
    if (!viewer.classList.contains('zoom') && Math.abs(dx)>60) show(index+Math.sign(-dx))
  }
})()