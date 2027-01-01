// The English copy lives in index.html. This holds the Chinese and what a script writes.
const ZH = {
  pageTitle: 'ModKit：開源 Modbus Client、Server 模擬與 AI MCP 工具',
  'nav.skip': '跳過動畫',
  'nav.doc': 'Modbus 點位表',
  'nav.edition': '版次',
  'nav.features': '功能',
  'nav.mcp': 'AI 與 MCP',
  'nav.showcase': '實機畫面',
  'nav.cta': '下載',
  'hero.title': '把點位表讀成對的數值',
  'hero.subtitle':
    'ModKit 是開源的 Modbus 桌面工具。連上設備、解出數值、模擬伺服器，都在同一個視窗完成。',
  'hero.download': '下載 ModKit',
  'hero.source': '檢視原始碼',
  'hero.meta': 'Windows、macOS、Linux。MIT 授權。',
  'col.addr': '位址',
  'col.name': '名稱',
  'col.type': '型別',
  'col.len': '長度',
  'col.scale': '倍率',
  'col.unit': '單位',
  'col.remark': '備註',
  'hero.pen': '這四筆都<br />沒寫順序！',
  'try.title': '廠商沒寫位元組順序，只好四種都試',
  'try.row': '位址 0004，Grid Frequency，FLOAT，Hz',
  'try.DCBA': '頻率不可能這麼低',
  'try.BADC': '太誇張',
  'try.CDAB': '等於沒電',
  'try.ABCD': '60 Hz，就是它',
  'land.title': '查清楚的順序，記在讀取群組裡',
  'land.text':
    '每個讀取群組各有自己的位元組順序。下次打開專案，位址 4 直接就是 60.01，型別、縮放、HEX、位元和註解都在同一列。',
  'fault.title': '讓模擬 Server 故意出錯',
  'fault.text':
    '現場的設備會拒絕、會沉默、會慢。在 Server 視窗的 Fault rules 加一條規則，模擬 Server 就會照著出錯，上線前就能看到你的程式怎麼反應。點一列重播。',
  'fault.rule': '規則',
  'fault.ask': '請求',
  'fault.wait': '等了多久',
  'fault.reply': '回覆',
  'fault.result': '結果',
  'fault.pen': '就這樣不理你',
  'fault.note':
    '示意動畫。規則可以限定 Unit ID、位址與讀寫方向，也可以每 N 次觸發一次，或在幾秒後自動失效。',
  'scan.title': '附表：站號 0 到 255',
  'scan.text':
    '有些站號會回資料，有些會拒絕，有些只是閘道器代答。ModKit 把四種結果分開標示，不會把閘道器的錯誤當成設備在線。',
  'scan.pen': '這一整塊<br />是閘道器在回',
  'scan.ok': 'OK：回了資料',
  'scan.exception': 'EXCEPTION：設備拒絕',
  'scan.gateway': 'GATEWAY：閘道器代答',
  'scan.silent': 'NO REPLY：沒有回覆',
  'scan.again': '再掃一次',
  'split.title': '設備還沒到貨的時候',
  'split.text':
    'Split 模式把 Client 和 Server 開成兩個視窗，經由 127.0.0.1 對接。點位表、寫入和例外處理，都能先在自己的電腦上走一遍。',
  'split.pen': '位址 4，兩邊都是 60.01',
  'mcp.title': '把這份表交給 AI',
  'mcp.text':
    'ModKit 內建 MCP 伺服器。AI Agent 可以讀懂規格書、建好 Client 和模擬 Server，再逐點比對兩邊的數值。',
  'mcp.guard': 'MCP 預設關閉，只有你能打開。寫入實體設備另有一個開關，也是預設關閉。',
  'agent.1': '建立模擬伺服器',
  'agent.2': '把點位表套到 Server',
  'agent.7': '把 Client 指向 127.0.0.1',
  'agent.3': '同一份套到 Client',
  'agent.4': '連上模擬伺服器',
  'agent.5': '讀回每個點位',
  'agent.6': '逐點比對',
  'mcp.promptTitle': '讓 AI Agent 替你安裝',
  'mcp.promptText': '貼給 Claude Code、Codex 或其他能執行終端機指令的 AI Agent。',
  'mcp.copy': '複製提示詞',
  'gallery.title': '實機畫面',
  'gallery.text': '以下都是 ModKit 的實際截圖。點一下放大。',
  'gallery.bitmap': 'Bitmap：16 個位元各自的燈號、顏色與註解',
  'gallery.log': '通訊紀錄：原始 Hex 封包，可匯出 CSV',
  'gallery.server': 'Server：固定值、隨機值、斜坡與系統時間',
  'gallery.scan': 'Unit ID 掃描：每種暫存器類型各自的結果',
  'gallery.mcp': 'MCP 設定：啟用、寫入保護與連線指令',
  'spec.title': '規格',
  'spec.transport': '傳輸',
  'spec.types': '資料型別',
  'spec.typesValue': 'int / uint 16、32、64，float，double，UTF-8，UNIX，IEC 60870-5 時間，Bitmap',
  'spec.servers': '模擬伺服器',
  'spec.serversValue': '最多 10 台 TCP，或一台 RTU。Unit ID 0–255',
  'spec.faults': '故障規則',
  'spec.faultsValue': '每台最多 32 條',
  'spec.log': '通訊紀錄',
  'spec.logValue': '保留最近 1,000 筆',
  'spec.undo': '復原',
  'spec.undoValue': '100 步，設定可存成 JSON 專案檔',
  'dl.mac': '第一次開啟前，先在終端機執行：',
  'dl.windows': '出現 SmartScreen 時，按「其他資訊」，再按「仍要執行」。',
  'dl.sheet': '改完的那份',
  'dl.title': '換你讀自己的設備',
  'docs.manual': '使用手冊',
  'docs.mcp': 'MCP 說明文件',
  'docs.changelog': '更新紀錄',
  'footer.forkPrefix': 'Fork 自',
  'alt.groups': 'ModKit 的 Client 畫面，位址 4 的 Grid Frequency 顯示 60.01',
  'alt.splitServer': 'Split 模式的 Server 視窗，正在提供模擬數值',
  'alt.splitClient': 'Split 模式的 Client 視窗，已連線並讀到數值',
  'try.aria': '位元組順序',
  'lightbox.close': '關閉'
}

const SCRIPTED = {
  'zh-Hant': { copied: '已複製', copyFailed: '無法複製，請手動選取' },
  en: { copied: 'Copied', copyFailed: 'Copy failed, select the text instead' }
}

const $ = (selector, root = document) => root.querySelector(selector)
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const still = matchMedia('(prefers-reduced-motion: reduce)')

let lang = 'en'

// ─── Language ───────────────────────────────────────────────────────────────

const I18N_TARGETS = [
  ['data-i18n', (el) => el.innerHTML, (el, text) => (el.innerHTML = text)],
  ['data-i18n-alt', (el) => el.alt, (el, text) => (el.alt = text)],
  [
    'data-i18n-aria',
    (el) => el.getAttribute('aria-label'),
    (el, text) => el.setAttribute('aria-label', text)
  ]
]
const translatable = I18N_TARGETS.flatMap(([attribute, read, write]) =>
  $$(`[${attribute}]`).map((el) => ({ el, key: el.getAttribute(attribute), en: read(el), write }))
)
const enTitle = document.title

function applyLanguage(next) {
  lang = next
  document.documentElement.lang = next
  document.title = next === 'en' ? enTitle : ZH.pageTitle
  for (const { el, key, en, write } of translatable) write(el, next === 'en' ? en : ZH[key])
  for (const button of $$('.lang-btn'))
    button.setAttribute('aria-pressed', String(button.dataset.lang === next))
  document.documentElement.classList.remove('translating')
}

// ─── Four byte orders for one value ─────────────────────────────────────────

/** What the device sent for address 4, in the order it arrived */
const WIRE = [0x42, 0x70, 0x0a, 0x3d]
/** Which wire byte lands in each slot, in the order the orders are tried */
const TRIALS = [
  [3, 2, 1, 0],
  [1, 0, 3, 2],
  [2, 3, 0, 1],
  [0, 1, 2, 3]
]
const SOLVED = TRIALS.length - 1

function decode(order) {
  const view = new DataView(new ArrayBuffer(4))
  order.forEach((wire, slot) => view.setUint8(slot, WIRE[wire]))
  const value = view.getFloat32(0)
  if (value < 1e-3 || value >= 1e6) return value.toExponential(2).replace('+', '')
  return String(Number(value.toPrecision(4)))
}

const trial = $('.trial')
const bench = $('.bench')
const byteEls = $$('.byte')
const orderButtons = $$('.order')
/** Styles.css unpins the bench under the same condition */
const unpinned = matchMedia('(prefers-reduced-motion: reduce), (max-height: 520px)')
let tried = SOLVED

function tryOrder(next) {
  if (next === tried) return
  byteEls.forEach((el, wire) => {
    const before = TRIALS[tried].indexOf(wire)
    const after = TRIALS[next].indexOf(wire)
    el.style.setProperty('--slot', after)
    if (still.matches || before === after) return
    // Bytes that pass each other take the upper and the lower lane.
    const lane = after > before ? -30 : 30
    el.animate(
      [
        { transform: `translateX(${before * 100}%)` },
        { transform: `translate(${(before + after) * 50}%, ${lane}%)` },
        { transform: `translateX(${after * 100}%)` }
      ],
      { duration: 620, easing: 'cubic-bezier(0.3, 0, 0.15, 1)' }
    )
  })
  $('.value').textContent = decode(TRIALS[next])
  bench.classList.toggle('solved', next === SOLVED)
  orderButtons.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === next))
    button.classList.toggle('tried', unpinned.matches || index <= next)
  })
  tried = next
}

const pinnedFrom = () =>
  trial.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(bench).top)
const pinnedFor = () => trial.offsetHeight - bench.offsetHeight

function followScroll() {
  if (unpinned.matches) return
  const progress = (scrollY - pinnedFrom()) / pinnedFor()
  tryOrder(Math.max(0, Math.min(SOLVED, Math.floor(progress * TRIALS.length))))
}
// Where the bench is pinned, the scroll position decides the order, so a click scrolls there.
orderButtons.forEach((button, index) =>
  button.addEventListener('click', () => {
    if (unpinned.matches) return tryOrder(index)
    const top = pinnedFrom() + pinnedFor() * ((index + 0.5) / TRIALS.length)
    scrollTo({ top, behavior: 'smooth' })
  })
)
addEventListener('scroll', followScroll, { passive: true })
addEventListener('resize', followScroll)
unpinned.addEventListener('change', () => {
  if (!unpinned.matches) return followScroll()
  tryOrder(SOLVED)
  for (const button of orderButtons) button.classList.add('tried')
})
followScroll()

// ─── Pen strokes, drawn the first time they are seen ────────────────────────

/** Runs once, when that much of the element is on screen */
function onceSeen(el, run, threshold = 0.35) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      run()
    },
    { threshold }
  )
  observer.observe(el)
}
$$('.steps li').forEach((step, index) => step.style.setProperty('--turn', index))
for (const el of $$('[data-draw]:not([data-draw="later"])'))
  onceSeen(el, () => el.classList.add('drawn'))

// ─── Fault rules ────────────────────────────────────────────────────────────

/** How long each rule keeps the client waiting in the demo, in ms. Not to scale. */
const WAITS = { ok: 120, exception: 120, delay: 1100, timeout: 2600 }

function playFault(row) {
  if (still.matches) return
  const held = WAITS[row.dataset.fault]
  const asked = 350
  const appear = (el, delay) =>
    el.animate([{ clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -5% -20% 0)' }], {
      duration: 300,
      delay,
      fill: 'backwards'
    })
  for (const el of $$('.ask span, .waited i, .answer span, .outcome span', row))
    for (const animation of el.getAnimations()) animation.cancel()
  appear($('.ask span', row), 0)
  $('.waited i', row).animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], {
    duration: held,
    delay: asked,
    fill: 'backwards'
  })
  appear($('.answer span', row), asked + held)
  appear($('.outcome span', row), asked + held + 150)
}
const faultRows = $$('[data-fault]')
for (const row of faultRows) row.addEventListener('click', () => playFault(row))
onceSeen($('.faults'), () => faultRows.forEach(playFault))

// ─── Unit ID scan ───────────────────────────────────────────────────────────

const KIND_LABEL = { ok: 'OK', exception: 'EXCEPTION', gateway: 'GATEWAY', silent: 'NO REPLY' }
const scanFigure = $('.scan-figure')
const readout = $('.scan-readout')
const units = $$('.unit-grid i')
const kinds = units.map((cell) => cell.dataset.kind)
const describeUnit = (id) => `Unit ID ${id}: ${KIND_LABEL[kinds[id]]}`
let scanFrame = 0

function scan() {
  cancelAnimationFrame(scanFrame)
  if (still.matches) return scanFigure.classList.add('drawn')
  scanFigure.classList.remove('drawn')
  for (const cell of units) delete cell.dataset.kind
  const began = performance.now()
  let next = 0
  const tick = (now) => {
    const until = Math.min(units.length, Math.floor((now - began) / 11))
    for (; next < until; next++) units[next].dataset.kind = kinds[next]
    if (next > 0) readout.textContent = describeUnit(next - 1)
    if (next < units.length) return void (scanFrame = requestAnimationFrame(tick))
    readout.textContent = 'Unit ID 0–255'
    scanFigure.classList.add('drawn')
  }
  scanFrame = requestAnimationFrame(tick)
}
units.forEach((cell, id) =>
  cell.addEventListener('pointerenter', () => {
    if (cell.dataset.kind) readout.textContent = describeUnit(id)
  })
)
$('#scan-again').addEventListener('click', scan)
onceSeen($('.unit-grid'), scan)

// ─── Screenshots ────────────────────────────────────────────────────────────

const plateButtons = $$('[data-plate]')
for (const button of plateButtons)
  button.addEventListener('click', () => {
    for (const other of plateButtons) {
      other.setAttribute('aria-pressed', String(other === button))
      $(`#plate-${other.dataset.plate}`).classList.toggle('current', other === button)
    }
  })

// ─── Copy, lightbox, platform ───────────────────────────────────────────────

const copyButton = $('#copy-prompt-btn')
let copyRun = 0
copyButton.addEventListener('click', async () => {
  const run = ++copyRun
  try {
    await navigator.clipboard.writeText($('#mcp-prompt-code').textContent)
    copyButton.textContent = SCRIPTED[lang].copied
  } catch {
    copyButton.textContent = SCRIPTED[lang].copyFailed
  }
  await wait(2000)
  if (run !== copyRun) return
  const { en } = translatable.find(({ el }) => el === copyButton)
  copyButton.textContent = lang === 'en' ? en : ZH['mcp.copy']
})

const lightbox = $('#lightbox')
for (const trigger of $$('[data-zoom]'))
  trigger.addEventListener('click', () => {
    const image = $('#lightbox-img')
    image.src = trigger.dataset.zoom
    image.alt = $('img', trigger).alt
    lightbox.showModal()
  })
lightbox.addEventListener('click', () => lightbox.close())

const agentName = navigator.userAgent
// An iPad introduces itself as a Mac, and no Mac has a touch screen.
const isPhone =
  /Android|iPhone|iPad/.test(agentName) || (/Mac/.test(agentName) && navigator.maxTouchPoints > 1)
const os = [
  ['mac', /Mac/],
  ['windows', /Windows/],
  ['linux', /Linux/]
].find(([, pattern]) => pattern.test(agentName))
if (os && !isPhone) $(`[data-os="${os[0]}"]`).classList.add('yours')

/**
 * The file the download buttons start. Only Chromium tells an Intel Mac apart, so any other
 * browser on a Mac gets Apple Silicon. Linux has two package formats and gets to choose.
 */
async function ownFile() {
  if (!os || isPhone) return null
  if (os[0] === 'windows') return '-x64-setup.exe'
  if (os[0] !== 'mac') return null
  const hints = await navigator.userAgentData
    ?.getHighEntropyValues(['architecture'])
    .catch(() => undefined)
  return hints?.architecture === 'x86' ? '-x64.dmg' : '-arm64.dmg'
}

/** File names carry the version, so the links open the release page until GitHub answers */
async function linkLatestRelease() {
  try {
    const response = await fetch('https://api.github.com/repos/0lNicky/modkit/releases/latest')
    if (!response.ok) return
    const { tag_name: tag, assets } = await response.json()
    // Tags such as v2.3.0-icp.3 belong to the numbering before ModKit.
    if (!/^v\d+\.\d+\.\d+$/.test(tag)) return
    $('.brand-version').textContent = tag
    for (const link of $$('[data-file]')) {
      const asset = assets.find(({ name }) => name.endsWith(link.dataset.file))
      if (!asset) continue
      link.href = asset.browser_download_url
      link.dataset.name = asset.name
    }
  } catch {
    // Offline or blocked.
  }
}
linkLatestRelease()

// A download button also scrolls to the files, where the other choices are.
let own = null
ownFile().then((file) => (own = file && $(`[data-file="${file}"]`)))
for (const button of $$('a[href="#download"]'))
  button.addEventListener('click', (event) => {
    if (!own?.dataset.name) return
    // In Safari the jump to #download would cancel the download started by the same click.
    event.preventDefault()
    $('#download').scrollIntoView()
    own.click()
  })

for (const button of $$('.lang-btn'))
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang)
    try {
      localStorage.setItem('modkit-site-lang', button.dataset.lang)
    } catch {
      // Storage can be blocked; the choice then lasts for this visit.
    }
  })
applyLanguage(window.startLanguage())
document.documentElement.dataset.ready = ''
