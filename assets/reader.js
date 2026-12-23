// [new] Progressive enhancements for the two static sites
(() => {
  const $ = s => document.querySelector(s)
  const all = s => Array.from(document.querySelectorAll(s))
  const track = name => {
    window.gtag?.('event', name)
    window.umami?.track?.(name)
  }
  const peer = document.body.dataset.peer
  const production = document.body.dataset.theme === 'garden' ? 'diary.iniwach.com' : 'iniwach.com'
  function prepareLink(a) {
    if (!['http:', 'https:'].includes(a.protocol) || a.origin === location.origin) return
    if (a.hostname === production) {
      const url = new URL(a.href)
      url.host = location.host
      url.protocol = location.protocol
      a.href = url.href
    } else if (!a.hasAttribute('download') && !a.closest('.img-view')) {
      a.target = '_blank'
      a.relList.add('noopener')
    }
  }
  all('a[href]').forEach(prepareLink)
  const os = matchMedia('(prefers-color-scheme: dark)')
  let mode = ''
  try { mode = localStorage.appearance || '' } catch {}
  function paint() {
    document.documentElement.classList.toggle('dark', mode ? mode === 'dark' : os.matches)
    const button = $('#mode')
    const dark = document.documentElement.classList.contains('dark')
    button.textContent = dark ? '☀' : '☾'
    button.title = dark ? 'ライトモードに切り替え' : 'ダークモードに切り替え'
    button.setAttribute('aria-label', button.title)
  }
  $('#mode').onclick = () => {
    mode = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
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
  const pages = $('#pages')
  if (pages) {
    const size = 10
    const rows = all('.li[data-tags]').map(row => ({
      row,
      tags: (JSON.parse(row.dataset.tags) || []).map(norm),
      categories: (JSON.parse(row.dataset.categories) || []).map(norm)
    }))
    const buttons = all('[data-category], [data-tag]')
    function render() {
      const url = new URL(location.href)
      const params = url.searchParams
      const category = norm(params.get('category') || '')
      const tags = params.getAll('tag').map(norm)
      for (const b of buttons) {
        const active = b.dataset.category ? norm(b.dataset.category) === category : tags.includes(norm(b.dataset.tag))
        b.setAttribute('aria-pressed', active)
      }
      if (tags.length) $('#tag-filter').open = true
      const matches = rows.filter(item =>
        (!category || item.categories.includes(category)) && tags.every(t => item.tags.includes(t)))
      const total = Math.ceil(matches.length / size)
      const page = Math.max(1, Math.min(total, parseInt(params.get('page'), 10) || 1))
      rows.forEach(({row}) => row.hidden = true)
      matches.slice((page - 1) * size, page * size).forEach(({row}) => row.hidden = false)
      $('#count').textContent = matches.length + ' 件' + (total > 1 ? ' · ' + page + ' / ' + total + ' ページ' : '')
      pages.replaceChildren()
      function link(n, label) {
        params.set('page', n)
        const a = document.createElement('a')
        a.href = url.href
        a.textContent = label
        pages.append(a)
      }
      if (page > 1) link(page - 1, '← 前へ')
      if (page < total) link(page + 1, '次へ →')
      pages.hidden = total < 2
    }
    for (const b of buttons) b.onclick = () => {
      const url = new URL(location.href)
      const params = url.searchParams
      params.delete('page')
      if (b.dataset.category) {
        params.delete('category')
        if (b.getAttribute('aria-pressed') !== 'true') params.set('category', b.dataset.category)
      } else {
        const tags = params.getAll('tag')
        params.delete('tag')
        for (const tag of tags) if (norm(tag) !== norm(b.dataset.tag)) params.append('tag', tag)
        if (b.getAttribute('aria-pressed') !== 'true') params.append('tag', b.dataset.tag)
      }
      history.pushState(null, '', url)
      render()
    }
    window.addEventListener('popstate', render)
    render()
  } else {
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
  }
  async function json(url) {
    const r = await fetch(url, {credentials:'same-origin', signal:AbortSignal.timeout(4500)})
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
    prepareLink(a)
    a.append('　' + data.title)
  }).catch(() => {})
  const stream = $('.stream')
  if (stream?.dataset.status) json(stream.dataset.status).then(d => {
    if (d.live === true) stream.querySelector('span').textContent = '● 配信中　視聴する'
  }).catch(() => {})
  all('dialog').forEach(panel => {
    let outsidePointer = null
    function outside(e) {
      const box = panel.getBoundingClientRect()
      return e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom
    }
    panel.addEventListener('pointerdown', e => {
      outsidePointer = e.button === 0 && outside(e) ? e.pointerId : null
    })
    panel.addEventListener('pointercancel', () => { outsidePointer = null })
    panel.addEventListener('pointerup', e => {
      if (outsidePointer === e.pointerId && outside(e)) panel.close()
      outsidePointer = null
    })
  })
  const dialog = $('#search'), input = $('#search input'), cross = $('#search [type=checkbox]')
  const cache = new Map()
  let version = 0, timer
  async function search() {
    const id = ++version
    clearTimeout(timer)
    const results = $('#results')
    const status = $('#search small')
    results.replaceChildren()
    status.textContent = ''
    if (!input.value.trim()) return
    const words = norm(input.value.trim()).split(/\s+/)
    status.textContent = '検索中…'
    const failed = []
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
          a.textContent = row.title
          prepareLink(a)
          results.append(a)
        }
      } catch {
        if (id !== version) return
        cache.delete(base)
        failed.push(base === peer ? new URL(peer).hostname : 'このサイト')
      }
    }
    if (id !== version) return
    status.textContent = results.childElementCount + ' 件' + (failed.length ? ' · ' + failed.join('、') + ' の検索データを取得できません' : '')
    if (!failed.length && !results.childElementCount) track('search_empty')
  }
  function open() {
    input.value = ''
    dialog.showModal()
    track('search')
    search()
  }
  $('#find').onclick = () => open()
  all('[data-query]').forEach(b => b.onclick = () => open())
  input.oninput = () => {
    ++version
    clearTimeout(timer)
    if (!input.value.trim()) return search()
    timer = setTimeout(search, 180)
  }
  cross.onchange = search
  $('#clear').onclick = () => {input.value = ''; search(); input.focus()}
  if (new URLSearchParams(location.search).has('ads')) all('.preview-ad').forEach(el => el.hidden = false)
  const copy = $('[data-copy-url]')
  if (copy) copy.onclick = async () => {
    const status = $('.article-share small')
    try {
      await navigator.clipboard.writeText(copy.dataset.copyUrl)
      status.textContent = 'URLをコピーしました'
    } catch {
      status.textContent = 'コピーできませんでした。記事URL：' + copy.dataset.copyUrl
    }
  }
  const body = $('.article-body')
  if (!body) return
  const middle = $('article [data-placement=middle],article [data-preview=middle]')
  if (middle) {
    const headings = body.querySelectorAll('h2')
    if (headings.length > 1) headings[Math.floor(headings.length/2)].before(middle)
    else middle.remove()
  }
  const anchors = all('.toc a').map(a => [a,document.getElementById(decodeURIComponent(a.hash.slice(1)))])
  let reached = false
  function progress() {
    const rect = body.getBoundingClientRect()
    $('progress').value = (innerHeight - rect.top) / Math.max(rect.height,1)
    if (!reached && $('progress').value >= .75) {track('article_scroll_75'); reached = true}
    const active = anchors.filter(([,h]) => h && h.getBoundingClientRect().top <= 90).at(-1)
    anchors.forEach(([a,h]) => a.classList.toggle('active', !!h && h === active?.[1]))
  }
  window.addEventListener('scroll',progress,{passive:true})
  progress()
  all('.article-body .codefile .highlight').forEach(block => {
    const code = block.querySelector('td:last-child pre code') || block.querySelector('pre code')
    if (!code) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'copy-code'
    button.setAttribute('aria-label', 'コードをコピー')
    button.title = 'コードをコピー'
    button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>'
    const status = document.createElement('span')
    status.className = 'copy-status'
    status.setAttribute('role', 'status')
    status.hidden = true
    let timer
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(code.textContent)
        status.textContent = 'コピーしました'
        status.hidden = false
        clearTimeout(timer)
        timer = setTimeout(() => { status.hidden = true }, 2000)
      } catch { status.hidden = true }
    }
    block.append(button, status)
  })
  all('.article-body pre').forEach(pre => {
    if (pre.closest('.codefile')) return
    if (pre.querySelector('.ln') && !pre.querySelector('.cl')) return
    const b = document.createElement('button')
    b.textContent = 'コードをコピー'
    b.onclick = async () => {
      try {await navigator.clipboard.writeText(pre.innerText); b.textContent = 'コピーしました'}
      catch {b.textContent = 'コピーできませんでした'}
    }
    pre.before(b)
  })
  const viewer = $('#viewer')
  if (!viewer) return
  const stage = $('#viewer .stage'), toggle = $('#viewer .zoom-toggle')
  const status = $('#viewer [role=status]')
  const pics = all('.sn img').filter(im => !im.closest('a') || im.closest('.img-view') || /\.(png|jpe?g|gif|webp|avif)$/i.test(im.closest('a').pathname))
  let index = 0, start
  function zoom(active) {
    viewer.classList.toggle('zoom', active)
    toggle.setAttribute('aria-label', active ? '縮小' : '拡大')
    stage.scrollTo(0, 0)
  }
  function show(i) {
    index = (i + pics.length) % pics.length
    const im = pics[index]
    toggle.hidden = true
    zoom(false)
    status.textContent = '読み込み中…'
    const image = new Image()
    toggle.replaceChildren(image)
    image.alt = im.alt
    image.onload = () => {
      if (image.parentNode !== toggle) return
      status.textContent = ''
      toggle.hidden = false
    }
    image.onerror = () => {
      if (image.parentNode === toggle) status.textContent = '画像を読み込めませんでした'
    }
    image.src = im.closest('a')?.href || im.currentSrc || im.src
    $('#viewer small').textContent = (index+1)+' / '+pics.length+'　'+im.alt
    if (!viewer.open) viewer.showModal()
  }
  pics.forEach((im,i) => {
    if (!im.closest('a')) {
      im.onclick = () => show(i)
      im.tabIndex = 0
      im.onkeydown = e => {if (e.key === 'Enter') show(i)}
    } else im.closest('a').onclick = e => {e.preventDefault();show(i)}
  })
  $('#viewer .prev').onclick = () => show(index-1)
  $('#viewer .next').onclick = () => show(index+1)
  $('#viewer .close').onclick = () => viewer.close()
  toggle.onclick = () => zoom(!viewer.classList.contains('zoom'))
  stage.ontouchstart = e => {
    start = e.touches.length === 1 && !viewer.classList.contains('zoom') ? e.touches[0] : null
  }
  stage.ontouchcancel = () => { start = null }
  stage.addEventListener('touchend', e => {
    if (!start) return
    const end = e.changedTouches[0]
    const dx = end.clientX - start.clientX
    const dy = end.clientY - start.clientY
    start = null
    if (Math.abs(dx) > Math.max(60, Math.abs(dy))) {
      e.preventDefault()
      show(index - Math.sign(dx))
    }
  }, {passive:false})
})()
