// The Chinese copy lives in index.html. This holds the English and what a script writes.
const EN = {
  pageTitle: 'ModKit: open source Modbus client, server simulator and MCP tool',
  'nav.skip': 'Skip the animation',
  'nav.features': 'Features',
  'nav.showcase': 'Screenshots',
  'nav.mcp': 'AI and MCP',
  'nav.cta': 'Download',
  'hero.title': 'Actually understand<br />every register',
  'hero.subtitle':
    'ModKit is an open source Modbus desktop tool. Connect to a device, decode its values and simulate a server, all in one window.',
  'hero.download': 'Download ModKit',
  'hero.source': 'View the source',
  'hero.meta': 'Windows, macOS, Linux. MIT licensed.',
  'hero.cue': 'Scroll to follow one reply',
  'frame.title': 'The device sent back 13 bytes',
  'frame.text':
    'The first 9 say which request this answers, who replied and how long it is. The value is only in the last 4.',
  'decode.title': 'Wrong order, wrong value',
  'decode.text': 'The same 4 bytes, four arrangements, four answers. Try them.',
  'decode.aria': 'Byte order',
  'land.title': 'In ModKit, it is just a row',
  'land.text':
    'Type, value, scale, hex, bits and comment at a glance. Every read group can have its own byte order.',
  'fault.title': 'Break it on your desk first',
  'fault.text':
    'Devices in the field refuse, go silent and run slow. Add a fault rule to a simulated server and see how your software reacts before it ships.',
  'fault.aria': 'How the server answers',
  'fault.ok': 'Normal reply',
  'fault.exception': 'Exception 2',
  'fault.timeout': 'No response',
  'fault.delay': 'Delay',
  'fault.note':
    'Illustration. A rule can be limited to a unit ID, addresses or a direction, fire on every Nth request, or expire after a number of seconds.',
  'scan.title': 'One scan shows who is on the bus',
  'scan.text':
    'Some unit IDs return data, some refuse, and some are only the gateway answering. ModKit labels the four outcomes separately, so a gateway error never passes for a live device.',
  'scan.ok': 'OK: returned data',
  'scan.exception': 'EXCEPTION: the device refused',
  'scan.gateway': 'GATEWAY: the gateway answered',
  'scan.silent': 'NO REPLY: silence',
  'scan.again': 'Scan again',
  'split.title': 'No device? Test anyway',
  'split.text':
    'Split mode opens the client and the server as two windows talking over 127.0.0.1. Walk through the point table, writes and exceptions on your own computer first.',
  'mcp.title': 'Paste a point table. Let the agent take it from there',
  'mcp.text':
    'ModKit has a built-in MCP server. An AI agent can read the spec, set up the client and a simulated server, then compare the two point by point.',
  'mcp.guard':
    'MCP is off by default and only you can switch it on. Writing to real devices has its own switch, also off by default.',
  'agent.1': 'Create a simulated server',
  'agent.2': 'Apply the table to the server',
  'agent.3': 'Apply the same table to the client',
  'agent.4': 'Connect to the simulated server',
  'agent.7': 'Point the client at 127.0.0.1',
  'agent.5': 'Read every point back',
  'agent.6': 'Compare point by point',
  'mcp.promptTitle': 'Let an AI agent install it',
  'mcp.promptText': 'Paste this into Claude Code, Codex or any agent that can run shell commands.',
  'mcp.copy': 'Copy prompt',
  'gallery.title': 'Screenshots',
  'gallery.text': 'These are all captured from ModKit. Click one to enlarge it.',
  'gallery.bitmap': 'Bitmap: a light, color and comment for each of the 16 bits',
  'gallery.log': 'Transaction log: raw hex frames, with CSV export',
  'gallery.server': 'Server: fixed, random, ramp and clock values',
  'gallery.scan': 'Unit ID scan: a result for each register type',
  'gallery.mcp': 'MCP settings: enable, write guard and connection commands',
  'spec.transport': 'Transports',
  'spec.types': 'Data types',
  'spec.typesValue': 'int / uint 16, 32, 64, float, double, UTF-8, UNIX, IEC 60870-5 time, bitmap',
  'spec.servers': 'Simulated servers',
  'spec.serversValue': 'Up to 10 on TCP, or one on RTU. Unit ID 0–255',
  'spec.faults': 'Fault rules',
  'spec.faultsValue': 'Up to 32 per server',
  'spec.log': 'Transaction log',
  'spec.logValue': 'Keeps the latest 1,000',
  'spec.undo': 'Undo',
  'spec.undoValue': '100 steps, and setups save as a JSON project file',
  'dl.title': 'Now read your own device',
  'docs.manual': 'User manual',
  'docs.mcp': 'MCP docs',
  'docs.changelog': 'Changelog',
  'footer.forkPrefix': 'Fork of',
  'lightbox.close': 'Close',
  'alt.groups': 'The ModKit client, with Grid Frequency at address 4 reading 60.01',
  'alt.splitClient': 'The client window in split mode, connected and showing values',
  'alt.splitServer': 'The server window in split mode, serving simulated values'
}

const SCRIPTED = {
  'zh-Hant': {
    fields: ['交易編號', '協定', '長度', '站號', '功能碼', '位元組數', '數值'],
    sane: '60.01 Hz，正常的市電頻率。這台設備用的是 big-endian。',
    insane: '市電頻率不可能是這個數字。換一種順序。',
    copied: '已複製',
    copyFailed: '無法複製，請手動選取',
    waiting: '等待中'
  },
  en: {
    fields: ['Transaction', 'Protocol', 'Length', 'Unit', 'Function', 'Count', 'Value'],
    sane: '60.01 Hz, a normal grid frequency. This device is big-endian.',
    insane: 'No power grid runs at this frequency. Try another order.',
    copied: 'Copied',
    copyFailed: 'Copy failed, select the text instead',
    waiting: 'Waiting'
  }
}

const $ = (selector, root = document) => root.querySelector(selector)
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]
const MOTION = document.documentElement.classList.contains('motion')
const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x))
const mix = (a, b, k) => a + (b - a) * k
const smooth = (k) => k * k * (3 - 2 * k)
/** How far t is through the stretch from a to b, eased */
const through = (t, a, b) => smooth(clamp((t - a) / (b - a)))

let lang = 'zh-Hant'
const scripted = () => SCRIPTED[lang]

// ─── Language ───────────────────────────────────────────────────────────────

const languageListeners = []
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
  $$(`[${attribute}]`).map((el) => ({ el, key: el.getAttribute(attribute), zh: read(el), write }))
)
const zhTitle = document.title

function applyLanguage(next) {
  lang = next
  document.documentElement.lang = next
  document.title = next === 'en' ? EN.pageTitle : zhTitle
  for (const { el, key, zh, write } of translatable) write(el, next === 'en' ? EN[key] : zh)
  for (const button of $$('.lang-btn'))
    button.setAttribute('aria-pressed', String(button.dataset.lang === next))
  for (const listener of languageListeners) listener()
}

function initialLanguage() {
  const asked = new URLSearchParams(location.search).get('lang')
  if (asked) return asked.startsWith('en') ? 'en' : 'zh-Hant'
  try {
    const saved = localStorage.getItem('modkit-site-lang')
    if (saved in SCRIPTED) return saved
  } catch {
    // Storage can be blocked; the browser language decides.
  }
  return navigator.language.startsWith('zh') ? 'zh-Hant' : 'en'
}

// ─── The frame: a valid FC03 reply holding 60.01 at address 4 ────────────────

const FRAME = [0x00, 0x01, 0x00, 0x00, 0x00, 0x07, 0x00, 0x03, 0x04, 0x42, 0x70, 0x0a, 0x3d]
const FIELD_SPANS = [
  [0, 2],
  [2, 2],
  [4, 2],
  [6, 1],
  [7, 1],
  [8, 1],
  [9, 4]
]
const PAYLOAD_START = 9
/** Which wire byte lands in each slot */
const ORDERS = { ABCD: [0, 1, 2, 3], CDAB: [2, 3, 0, 1], BADC: [1, 0, 3, 2], DCBA: [3, 2, 1, 0] }

const hex = (byte) => byte.toString(16).toUpperCase().padStart(2, '0')

function decode(order) {
  const view = new DataView(new ArrayBuffer(4))
  ORDERS[order].forEach((from, slot) => view.setUint8(slot, FRAME[PAYLOAD_START + from]))
  const value = view.getFloat32(0)
  if (value < 1e-3 || value >= 1e6) return value.toExponential(2).replace('+', '')
  return value > 1000 ? String(Math.round(value)) : String(Number(value.toPrecision(4)))
}

const bytesEl = $('.bytes')
const valueEl = $('.value')
const verdictEl = $('.verdict')
const byteEls = FRAME.map((byte, index) => {
  const el = document.createElement('span')
  el.className = 'byte'
  el.append(hex(byte))
  if (index < PAYLOAD_START) {
    el.dataset.header = ''
  } else {
    el.dataset.register = String((index - PAYLOAD_START) >> 1)
    const bits = document.createElement('span')
    bits.className = 'bits'
    for (let bit = 7; bit >= 0; bit--) {
      const dot = document.createElement('i')
      if ((byte >> bit) & 1) dot.className = 'on'
      bits.append(dot)
    }
    el.append(bits)
  }
  bytesEl.append(el)
  return el
})
const fieldEls = FIELD_SPANS.map(([start]) => {
  const el = document.createElement('span')
  el.className = 'field'
  if (start === PAYLOAD_START) el.dataset.payload = ''
  bytesEl.append(el)
  return el
})

let order = 'CDAB'
const slotOf = (wire) => ORDERS[order].indexOf(wire)

const ROLL_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
let valueText = ''

/** One reel per character: the old one rolls out, some hex goes by, the new one stops */
function reel(from, to, index) {
  const cell = document.createElement('span')
  cell.className = 'reel-cell'
  const strip = document.createElement('span')
  strip.className = 'reel-strip'
  const passing = Array.from({ length: 3 + index }, () =>
    Math.floor(Math.random() * 16)
      .toString(16)
      .toUpperCase()
  )
  for (const character of [to, ...passing, from]) {
    const face = document.createElement('span')
    face.textContent = character
    strip.append(face)
  }
  cell.append(strip)
  const timing = { duration: 1200 + index * 110, easing: ROLL_EASE, fill: 'both' }
  strip.animate(
    [
      { transform: `translateY(-${passing.length + 1}em)`, filter: 'blur(0)' },
      { filter: 'blur(0.03em)', offset: 0.2 },
      { transform: 'translateY(0)', filter: 'blur(0)' }
    ],
    timing
  )
  if (!from || !to)
    cell.animate([{ width: from ? '1ch' : '0ch' }, { width: to ? '1ch' : '0ch' }], timing)
  return cell
}

function showValue(next) {
  const before = valueText
  if (next === before) return
  valueText = next
  if (!MOTION || !before) {
    valueEl.textContent = next
    return
  }
  const spoken = document.createElement('span')
  spoken.className = 'sr-only'
  spoken.textContent = next
  const reels = document.createElement('span')
  reels.className = 'reels'
  reels.setAttribute('aria-hidden', 'true')
  for (let index = 0; index < Math.max(before.length, next.length); index++)
    reels.append(reel(before[index] ?? '', next[index] ?? '', index))
  valueEl.replaceChildren(spoken, reels)
}

let verdictRun = 0
async function showVerdict(text, animated) {
  const run = ++verdictRun
  for (const animation of verdictEl.getAnimations()) animation.cancel()
  if (!animated) {
    verdictEl.textContent = text
    return
  }
  const gone = { opacity: 0, filter: 'blur(6px)' }
  const there = { opacity: 1, filter: 'blur(0)' }
  verdictEl.animate([there, gone], { duration: 260, fill: 'forwards' })
  await new Promise((resolve) => setTimeout(resolve, 800))
  if (run !== verdictRun) return
  for (const animation of verdictEl.getAnimations()) animation.cancel()
  verdictEl.textContent = text
  verdictEl.animate(
    [
      { ...gone, transform: 'translateY(10px)' },
      { ...there, transform: 'none' }
    ],
    { duration: 600, easing: ROLL_EASE }
  )
}

function setOrder(next) {
  const changed = next !== order
  order = next
  showValue(decode(next))
  valueEl.dataset.sane = String(next === 'ABCD')
  showVerdict(next === 'ABCD' ? scripted().sane : scripted().insane, MOTION && changed)
  for (const button of $$('[data-order]'))
    button.setAttribute('aria-pressed', String(button.dataset.order === next))
  for (let wire = 0; wire < 4; wire++)
    byteEls[PAYLOAD_START + wire].style.order = String(slotOf(wire))
  wakeStage()
}
for (const button of $$('[data-order]'))
  button.addEventListener('click', () => setOrder(button.dataset.order))

languageListeners.push(() => {
  fieldEls.forEach((el, index) => (el.textContent = scripted().fields[index]))
  setOrder(order)
})

// ─── The stage: everything is a function of how far the journey has scrolled ─

/** When each scene starts, in beats */
const BEAT = {
  assemble: 0.25,
  framed: 1.15,
  split: 2.0,
  decode: 2.7,
  land: 5.0,
  done: 6.7,
  end: 7.3
}
/** Screen heights scrolled per beat. .journey is end * PACE + 1 screens tall. */
const PACE = 1.4
/** Beats per second at most going down, so a hard flick still plays the scenes in between */
const TOP_SPEED = 0.9
/** The Value cell of address 4 inside the screenshot, as fractions of it */
const CELL = { x: 0.391, y: 0.4062, font: 0.0079 }
const SHOT_RATIO = 1834 / 2960

const journey = $('.journey')
const stage = $('.stage')
const shot = $('.shot')
const noise = $('.noise')
const decoder = $('.decoder')
const copies = {
  hero: $('.hero-copy'),
  cue: $('.scroll-cue'),
  frame: $('.beat-frame'),
  decode: $('.beat-decode'),
  land: $('.beat-land')
}

let width = 0
let height = 0
let time = -1
let stageFrame = 0
let lastTick = 0
let stageVisible = true
let landed = false
let valueSize = { height: 0, font: 1 }
let valueLength = 8
/** Where the copy of each scene ends, which is where the rest of the scene can start */
const textEnd = { frame: 0, decode: 0, land: 0 }
const slots = [0, 1, 2, 3].map((wire) => slotOf(wire))
/** Where each byte waits inside the noise, as fractions of the stage */
const SCATTER = [
  [0.62, 0.2],
  [0.9, 0.34],
  [0.71, 0.82],
  [0.95, 0.68],
  [0.56, 0.9],
  [0.83, 0.12],
  [0.66, 0.44],
  [0.93, 0.88],
  [0.78, 0.27],
  [0.74, 0.58],
  [0.87, 0.5],
  [0.81, 0.73],
  [0.64, 0.66]
]

function show(el, opacity) {
  el.style.opacity = opacity
  el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible'
}

let staged = document.documentElement.classList.contains('staged')
let checkedWidth = innerWidth

/** Swaps the stage for the stacked page when it does not fit, and back */
function chooseLayout() {
  // On a phone the height also changes as the address bar hides, which is no reason to swap.
  if (matchMedia('(pointer: coarse)').matches && innerWidth === checkedWidth) return
  checkedWidth = innerWidth
  if (window.stageFits() === staged) return
  staged = !staged
  document.documentElement.classList.toggle('staged', staged)
  time = -1
  if (staged) return
  const drawn = [...Object.values(copies), decoder, verdictEl, valueEl, shot, ...fieldEls]
  for (const el of drawn) el.removeAttribute('style')
  byteEls.forEach((el, index) => {
    el.removeAttribute('style')
    if (index >= PAYLOAD_START) el.style.order = String(slotOf(index - PAYLOAD_START))
  })
}

function measure() {
  if (!staged) return
  width = stage.clientWidth
  height = stage.clientHeight
  const font = parseFloat(getComputedStyle(valueEl).fontSize)
  valueSize = { font, height: font }
  for (const name of Object.keys(textEnd))
    textEnd[name] = copies[name].offsetTop + copies[name].offsetHeight
  const scale = Math.min(devicePixelRatio, 2)
  noise.width = width * scale
  noise.height = height * scale
  buildNoise(scale)
  wakeStage()
}

/** On a narrow screen the copy fills the middle, so the bytes wait above and below it. */
function scatterPlace(index) {
  const [x, y] = SCATTER[index]
  if (width >= 760) return [x, y]
  return [0.08 + ((x - 0.55) / 0.4) * 0.84, y < 0.55 ? 0.1 + y * 0.24 : 0.78 + (y - 0.55) * 0.3]
}

/** Byte positions once the frame has assembled. A narrow screen breaks it after the unit ID. */
function framePlace(index) {
  const narrow = width < 760
  const pitch = narrow ? Math.min(52, (width - 32) / 7) : Math.min(96, (width - 64) / 13)
  const row = narrow && index >= 7 ? 1 : 0
  const count = narrow ? (row ? 6 : 7) : 13
  const column = row ? index - 7 : index
  return {
    pitch,
    x: width / 2 + (column - (count - 1) / 2) * pitch,
    y: narrow
      ? Math.max(height * 0.5 - 60, textEnd.frame + 44) + row * 120
      : Math.max(height * 0.5, textEnd.frame + 50),
    scale: pitch / 66
  }
}

function drawStage(t) {
  show(copies.hero, 1 - through(t, 0.1, 0.55))
  copies.hero.style.transform = `translateY(${-90 * through(t, 0, 0.6)}px)`
  show(copies.cue, 1 - through(t, 0, 0.2))
  show(copies.frame, through(t, 0.95, 1.2) * (1 - through(t, 1.85, 2.1)))
  show(copies.decode, through(t, 2.35, 2.65) * (1 - through(t, BEAT.land - 0.25, BEAT.land)))
  const decoding = through(t, 2.55, 2.8) * (1 - through(t, BEAT.land - 0.5, BEAT.land - 0.25))
  show(decoder, decoding)

  // What lands is what the app shows. The last check runs once the buttons are gone.
  const landing = t > BEAT.land - 0.7
  const mustLand = (landing && !landed) || t > BEAT.land - 0.25
  if (mustLand && order !== 'ABCD') setOrder('ABCD')
  landed = landing

  // Where the headline takes most of a small screen, the waiting bytes sit back behind it.
  const waiting = width < 760 && copies.hero.offsetHeight > height * 0.62 ? 0.18 : 1
  const bytesY = Math.max(height * 0.44, textEnd.decode + 36)
  decoder.style.top = `${height * 0.58}px`
  const valueHome = height * 0.76
  verdictEl.style.top = `${height * 0.2 + valueSize.height * 0.62}px`

  const dataPitch = Math.min(130, (width - 48) / 4.3, height * 0.15)
  const gather = through(t, BEAT.split, BEAT.decode)
  const dissolve = through(t, BEAT.land - 0.2, BEAT.land + 0.05)
  byteEls.forEach((el, index) => {
    const start = index * 0.018
    const fly = through(t, BEAT.assemble + start, BEAT.framed - 0.25 + start)
    const [scatterX, scatterY] = scatterPlace(index)
    const framed = framePlace(index)
    const drift = Math.sin(performance.now() / 1400 + index * 1.7) * 7 * (1 - fly)
    let x = mix(scatterX * width, framed.x, fly)
    let y = mix(scatterY * height + drift, framed.y, fly) - Math.sin(fly * Math.PI) * 70
    let scale = mix(0.62, framed.scale, fly)
    let opacity = mix(waiting, 1, fly)
    if (index < PAYLOAD_START) {
      const fall = through(t, BEAT.split + index * 0.03, BEAT.split + 0.35 + index * 0.03)
      y += fall * height * 0.35
      opacity *= 1 - fall
      el.style.filter = fall > 0 && fall < 1 ? `blur(${fall * 8}px)` : ''
    } else {
      const slot = slots[index - PAYLOAD_START]
      const travel = Math.abs(slot - Math.round(slot))
      x = mix(x, width / 2 + (slot - 1.5) * dataPitch, gather)
      y = mix(y, bytesY - travel * 60 * (index % 2 ? 1 : -1), gather)
      scale = mix(scale, dataPitch / 74, gather)
      y += dissolve * (valueHome - bytesY) * 0.6
      opacity *= 1 - dissolve
      el.style.setProperty('--bits', gather)
    }
    el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
    el.style.opacity = opacity
  })
  const fieldOpacity = through(t, 1.0, 1.25) * (1 - through(t, 1.9, 2.1))
  fieldEls.forEach((el, index) => {
    const [start, length] = FIELD_SPANS[index]
    const first = framePlace(start)
    const inset = 5
    el.style.fontSize = `${clamp(first.pitch * 0.235, 11, 13.6)}px`
    el.style.width = `${first.pitch * length - inset * 2}px`
    el.style.transform = `translate(${first.x - first.pitch / 2 + inset}px, ${first.y + 34}px)`
    el.style.opacity = fieldOpacity
  })

  // The value flies into its cell, then the window it belongs to pulls back around it.
  const narrow = width < 760
  const shotWidth = Math.min(
    width * (narrow ? 0.94 : 0.9),
    (height * (height < 760 ? 0.57 : 0.62)) / SHOT_RATIO
  )
  const shotHeight = shotWidth * SHOT_RATIO
  const endScale = narrow ? 1.9 : 1
  const arrive = through(t, BEAT.land - 0.15, BEAT.land + 0.2)
  const enter = through(t, BEAT.land + 0.12, BEAT.land + 0.5)
  const pull = through(t, BEAT.land + 0.45, BEAT.done - 0.3)
  const scale = mix(narrow ? 5 : 4.2, endScale, pull)
  const restX = narrow ? width * 0.42 : width / 2 + (CELL.x - 0.5) * shotWidth
  const restY = narrow
    ? Math.max(height * 0.55, textEnd.land + 20 + CELL.y * shotHeight * endScale)
    : height - 28 - shotHeight + CELL.y * shotHeight
  const cellX = mix(width / 2, restX, pull)
  const cellY = mix(height / 2, restY, pull)
  shot.style.width = `${shotWidth}px`
  shot.style.transform = `translate(${cellX - CELL.x * shotWidth * scale}px, ${
    cellY - CELL.y * shotHeight * scale
  }px) scale(${scale})`
  show(shot, enter)
  shot.style.setProperty('--mark', through(t, BEAT.land + 0.9, BEAT.land + 1.3))

  const valueScale = mix(1, (CELL.font * shotWidth * scale) / valueSize.font, arrive)
  const valueX = mix(width / 2, cellX, arrive)
  const valueY = mix(valueHome, cellY, arrive)
  const fit = Math.min(1, (width - 48) / (valueLength * valueSize.font * 0.6))
  const drawn = valueScale * mix(fit, 1, arrive)
  valueEl.style.transform = `translate(${valueX}px, ${valueY}px) scale(${drawn}) translate(-50%, -50%)`
  show(valueEl, through(t, 2.6, 2.85) * (1 - through(t, BEAT.land + 0.7, BEAT.land + 1.1)))
  show(copies.land, through(t, BEAT.land + 1.15, BEAT.land + 1.45))
  drawNoise(1 - through(t, 0.35, 1.05))
}

function stageTick(now) {
  stageFrame = 0
  const elapsed = Math.min(0.05, (now - lastTick) / 1000)
  lastTick = now
  if (!stageVisible || !staged) return
  const target = clamp(-journey.getBoundingClientRect().top / (height * PACE), 0, BEAT.end)
  const step = (target - time) * (1 - Math.exp(-elapsed * 6))
  time = time < 0 ? target : time + Math.min(step, TOP_SPEED * elapsed)
  if (Math.abs(time - target) < 0.0008) time = target
  let moving = time !== target
  slots.forEach((slot, wire) => {
    const goal = slotOf(wire)
    const next = Math.abs(goal - slot) < 0.004 ? goal : mix(slot, goal, 1 - Math.exp(-elapsed * 4))
    if (next !== goal) moving = true
    slots[wire] = next
  })
  valueLength = mix(valueLength, valueText.length, 1 - Math.exp(-elapsed * 6))
  drawStage(time)
  if (moving || time < 1.1) wakeStage()
}
function wakeStage() {
  if (staged && height && stageVisible && !stageFrame) stageFrame = requestAnimationFrame(stageTick)
}

// ─── Hex noise behind the hero ──────────────────────────────────────────────

const GRID = { x: 46, y: 34 }
let atlas = null
let noiseCells = []
let noiseScale = 1
const pointer = { x: -999, y: -999 }

function buildNoise(scale) {
  noiseScale = scale
  atlas = document.createElement('canvas')
  atlas.width = GRID.x * 16 * scale
  atlas.height = GRID.y * 16 * scale
  const context = atlas.getContext('2d')
  context.scale(scale, scale)
  context.font = "500 17px 'JetBrains Mono', monospace"
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = '#8fd0b0'
  for (let byte = 0; byte < 256; byte++)
    context.fillText(hex(byte), ((byte % 16) + 0.5) * GRID.x, ((byte >> 4) + 0.5) * GRID.y)
  const columns = Math.ceil(width / GRID.x)
  const rows = Math.ceil(height / GRID.y)
  noiseCells = Array.from({ length: columns * rows }, (_, index) => ({
    column: index % columns,
    row: Math.floor(index / columns),
    byte: Math.floor(Math.random() * 256),
    flash: 0
  }))
}

function drawNoise(strength) {
  const context = noise.getContext('2d')
  context.setTransform(1, 0, 0, 1, 0, 0)
  context.clearRect(0, 0, noise.width, noise.height)
  if (strength <= 0.01) return
  context.scale(noiseScale, noiseScale)
  const now = performance.now() / 1000
  for (let i = 0; i < noiseCells.length / 90; i++) {
    const cell = noiseCells[Math.floor(Math.random() * noiseCells.length)]
    cell.byte = Math.floor(Math.random() * 256)
    cell.flash = 1
  }
  for (const cell of noiseCells) {
    const x = cell.column * GRID.x
    const y = cell.row * GRID.y
    const across = x / width
    const wave = Math.max(0, Math.sin(across * 7 + cell.row * 0.22 - now * 1.3)) ** 6
    const near = Math.max(0, 1 - Math.hypot(x + 23 - pointer.x, y + 17 - pointer.y) / 170)
    // The headline sits on the left, so the noise thins out there.
    const room = width < 760 ? 0.28 : 0.22 + 0.78 * smooth(clamp((across - 0.35) / 0.35))
    cell.flash *= 0.95
    const alpha = (0.1 + wave * 0.3 + cell.flash * 0.35 + near * 0.6) * room * strength
    if (alpha < 0.015) continue
    context.globalAlpha = Math.min(alpha, 0.85)
    context.drawImage(
      atlas,
      (cell.byte % 16) * GRID.x * noiseScale,
      (cell.byte >> 4) * GRID.y * noiseScale,
      GRID.x * noiseScale,
      GRID.y * noiseScale,
      x,
      y + (1 - strength) * 60 * (cell.row % 2 ? 1 : -1),
      GRID.x,
      GRID.y
    )
  }
  context.globalAlpha = 1
}

if (MOTION) {
  addEventListener('scroll', wakeStage, { passive: true })
  addEventListener('resize', () => {
    chooseLayout()
    if (stage.clientWidth !== width || stage.clientHeight !== height) measure()
  })
  stage.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX
    pointer.y = event.clientY
  })
  stage.addEventListener('pointerleave', () => (pointer.x = pointer.y = -999))
  new IntersectionObserver(([entry]) => {
    stageVisible = entry.isIntersecting
    if (!stageVisible) time = -1
    wakeStage()
  }).observe(journey)
  measure()
  document.fonts.ready.then(measure)
}

/** Calls back with whether the element is on screen, each time that changes */
const onVisible = (el, callback, threshold = 0.25) =>
  new IntersectionObserver(([entry]) => callback(entry.isIntersecting), { threshold }).observe(el)
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// ─── Fault lab ──────────────────────────────────────────────────────────────

const lane = $('.lane')
const wire = $('.wire')
const pulse = $('.pulse')
const laneLog = $('.lane-log')
const FAULTS = {
  ok: { rule: 'normal', reply: '42 70 0A 3D', result: 'OK', ms: 0 },
  exception: { rule: 'exception 2', reply: '83 02', result: 'Exception 2', ms: 0 },
  timeout: { rule: 'no_response', reply: null, result: 'Timeout', ms: 2200 },
  delay: { rule: 'delay 250 ms', reply: '42 70 0A 3D', result: 'OK, +250 ms', ms: 1300 }
}
let fault = 'ok'
/** The demo walks through the faults by itself until a visitor picks one */
let faultChosen = false
let laneVisible = false
let laneRun = 0
let request = 0

function showFault() {
  lane.dataset.fault = fault
  $('.node-rule').textContent = FAULTS[fault].rule
  for (const button of $$('[data-fault]', $('.lab-toggle')))
    button.setAttribute('aria-pressed', String(button.dataset.fault === fault))
}

function logResult() {
  const row = document.createElement('li')
  const number = document.createElement('span')
  number.textContent = `#${String(++request).padStart(3, '0')}`
  const what = document.createElement('span')
  what.textContent = 'FC03 4 x2'
  const result = document.createElement('b')
  result.className = `tone-${fault}`
  result.textContent = FAULTS[fault].result
  row.append(number, what, result)
  laneLog.prepend(row)
  while (laneLog.children.length > 4) laneLog.lastChild.remove()
}

function send(text, isReply) {
  pulse.textContent = text
  pulse.toggleAttribute('data-reply', isReply)
  const distance = wire.clientWidth - pulse.offsetWidth
  const places = isReply ? [distance, 0] : [0, distance]
  return pulse
    .animate(
      places.map((x) => ({ transform: `translateX(${x}px)`, opacity: 1 })),
      { duration: 1200, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }
    )
    .finished.catch(() => undefined)
}

async function runLane() {
  const run = ++laneRun
  const current = () => run === laneRun
  const state = $('.node-state')
  while (current() && laneVisible) {
    const { reply, result, ms } = FAULTS[fault]
    state.textContent = scripted().waiting
    await send('03 0004 0002', false)
    if (!current()) return
    await wait(120 + ms)
    if (!current()) return
    if (reply) await send(reply, true)
    if (!current()) return
    state.textContent = result
    logResult()
    await wait(1300)
    if (!current()) return
    if (!faultChosen && request % 2 === 0) {
      const kinds = Object.keys(FAULTS)
      fault = kinds[(kinds.indexOf(fault) + 1) % kinds.length] ?? 'ok'
      showFault()
    }
  }
}

function startLane() {
  showFault()
  if (MOTION && laneVisible) return void runLane()
  if (MOTION) return
  $('.node-state').textContent = FAULTS[fault].result
  logResult()
}
for (const button of $$('[data-fault]', $('.lab-toggle')))
  button.addEventListener('click', () => {
    fault = button.dataset.fault
    faultChosen = true
    for (const animation of pulse.getAnimations()) animation.cancel()
    startLane()
  })
onVisible(lane, (visible) => {
  laneVisible = visible
  if (visible && MOTION) runLane()
  else laneRun++
})

// ─── Unit ID scan ───────────────────────────────────────────────────────────

const unitGrid = $('.unit-grid')
const readout = $('.scan-readout')
const KIND_LABEL = { ok: 'OK', exception: 'EXCEPTION', gateway: 'GATEWAY', silent: 'NO REPLY' }
/** An invented bus: a few devices, a gateway answering for a block, silence elsewhere */
const kindOf = (id) => {
  if ((id >= 1 && id <= 12) || [20, 21, 22, 40, 41, 100, 101, 102, 103, 200, 247].includes(id))
    return 'ok'
  if ([13, 23, 42, 104, 201].includes(id)) return 'exception'
  if (id >= 128 && id < 176) return 'gateway'
  return 'silent'
}
const units = Array.from({ length: 256 }, (_, id) => {
  const cell = document.createElement('i')
  cell.addEventListener('pointerenter', () => {
    if (cell.dataset.kind) readout.textContent = `Unit ID ${id}: ${KIND_LABEL[cell.dataset.kind]}`
  })
  unitGrid.append(cell)
  return cell
})
let scanFrame = 0

function finishScan() {
  units.forEach((cell, id) => (cell.dataset.kind = kindOf(id)))
  readout.textContent = 'Unit ID 0–255'
}
function scan() {
  cancelAnimationFrame(scanFrame)
  if (!MOTION) return finishScan()
  for (const cell of units) {
    delete cell.dataset.kind
    cell.classList.remove('head')
  }
  const began = performance.now()
  let next = 0
  const tick = (now) => {
    const until = Math.min(256, Math.floor((now - began) / 20))
    for (; next < until; next++) {
      units[next - 1]?.classList.remove('head')
      units[next].classList.add('head')
      units[next].dataset.kind = kindOf(next)
    }
    if (next > 0) readout.textContent = `Unit ID ${next - 1}: ${KIND_LABEL[kindOf(next - 1)]}`
    if (next < 256) {
      scanFrame = requestAnimationFrame(tick)
      return
    }
    units[255].classList.remove('head')
    readout.textContent = 'Unit ID 0–255'
  }
  scanFrame = requestAnimationFrame(tick)
}
$('#scan-again').addEventListener('click', scan)
let scanned = false
onVisible(unitGrid, (visible) => {
  if (!visible || scanned) return
  scanned = true
  scan()
})

// ─── Split windows swing together as they come up the screen ────────────────

const duo = $('.duo-stage')
if (MOTION) {
  const join = () => {
    const box = duo.getBoundingClientRect()
    if (box.bottom < 0 || box.top > innerHeight) return
    const progress = clamp((innerHeight - box.top) / (innerHeight * 0.75))
    duo.style.setProperty('--join', String(1 - (1 - progress) ** 3))
  }
  addEventListener('scroll', join, { passive: true })
  addEventListener('resize', join)
  join()
}

// ─── Agent steps ────────────────────────────────────────────────────────────

const agentSteps = $('.agent-steps')
let agentPlayed = false
onVisible(
  agentSteps,
  async (visible) => {
    if (!visible || agentPlayed || !MOTION) return
    agentPlayed = true
    const steps = $$('li', agentSteps)
    agentSteps.classList.add('playing')
    for (const step of steps) {
      step.classList.add('active')
      await wait(950)
      step.classList.replace('active', 'done')
    }
  },
  0.5
)

// ─── Copy, lightbox, platform ───────────────────────────────────────────────

const copyButton = $('#copy-prompt-btn')
let copyRun = 0
copyButton.addEventListener('click', async () => {
  const run = ++copyRun
  try {
    await navigator.clipboard.writeText($('#mcp-prompt-code').textContent)
    copyButton.textContent = scripted().copied
  } catch {
    copyButton.textContent = scripted().copyFailed
  }
  await wait(2000)
  if (run !== copyRun) return
  const { zh } = translatable.find(({ el }) => el === copyButton)
  copyButton.textContent = lang === 'en' ? EN['mcp.copy'] : zh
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

/** The page carries a version of its own, which stays when GitHub does not answer */
async function showLatestVersion() {
  try {
    const response = await fetch('https://api.github.com/repos/0lNicky/modkit/releases/latest')
    if (!response.ok) return
    const { tag_name: tag } = await response.json()
    // Tags such as v2.3.0-icp.3 belong to the numbering before ModKit.
    if (/^v\d+\.\d+\.\d+$/.test(tag)) $('.brand-version').textContent = tag
  } catch {
    // Offline or blocked.
  }
}
showLatestVersion()

for (const button of $$('.lang-btn'))
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang)
    try {
      localStorage.setItem('modkit-site-lang', button.dataset.lang)
    } catch {
      // Storage can be blocked; the choice then lasts for this visit.
    }
  })
languageListeners.push(measure)
applyLanguage(initialLanguage())
showFault()
if (!MOTION) startLane()
document.documentElement.dataset.ready = ''
