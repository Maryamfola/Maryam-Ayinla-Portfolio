import { spawn } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'

const browserPath = process.env.BROWSER_PATH ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const baseUrl = process.env.PORTFOLIO_URL ?? 'http://127.0.0.1:4174/'
const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
]

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

async function waitForTarget(port) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`)
      const targets = await response.json()
      const page = targets.find((target) => target.type === 'page')
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl
    } catch {
      // The browser is still starting.
    }
    await delay(250)
  }
  throw new Error(`Browser debugging target did not start on port ${port}`)
}

async function connect(url) {
  const socket = new WebSocket(url)
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true })
    socket.addEventListener('error', reject, { once: true })
  })

  let nextId = 0
  const pending = new Map()
  const runtimeErrors = []
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      if (message.error) reject(new Error(message.error.message))
      else resolve(message.result)
    }
    if (message.method === 'Runtime.exceptionThrown') {
      runtimeErrors.push(message.params.exceptionDetails.text)
    }
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      runtimeErrors.push(message.params.args.map((argument) => argument.value ?? argument.description).join(' '))
    }
  })

  function send(method, params = {}) {
    const id = ++nextId
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject })
      socket.send(JSON.stringify({ id, method, params }))
    })
  }

  return { socket, send, runtimeErrors }
}

async function checkViewport(viewport, index) {
  const port = 9330 + index
  const userDataDir = await mkdtemp(path.join(tmpdir(), `maryam-portfolio-${viewport.name}-`))
  const browser = spawn(browserPath, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ], { stdio: 'ignore', windowsHide: true })

  try {
    const socketUrl = await waitForTarget(port)
    const client = await connect(socketUrl)
    await client.send('Page.enable')
    await client.send('Runtime.enable')
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: false,
    })
    await client.send('Page.navigate', { url: baseUrl })
    await delay(1200)
    await client.send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        const lazyImages = [...document.querySelectorAll('img[loading="lazy"]')]
        lazyImages.forEach((image) => { image.loading = 'eager' })
        for (let position = 0; position < document.documentElement.scrollHeight; position += innerHeight) {
          scrollTo(0, position)
          await new Promise((resolve) => setTimeout(resolve, 80))
        }
        await Promise.all(lazyImages.map((image) => {
          if (image.complete) return Promise.resolve()
          return new Promise((resolve) => {
            image.addEventListener('load', resolve, { once: true })
            image.addEventListener('error', resolve, { once: true })
            setTimeout(resolve, 2000)
          })
        }))
        scrollTo(0, 0)
        await new Promise((resolve) => setTimeout(resolve, 200))
      })()`,
    })

    const evaluation = await client.send('Runtime.evaluate', {
      returnByValue: true,
      awaitPromise: true,
      expression: `(async () => {
        const rect = (selector) => {
          const element = document.querySelector(selector)
          if (!element) return null
          const bounds = element.getBoundingClientRect()
          return { left: bounds.left, right: bounds.right, width: bounds.width, display: getComputedStyle(element).display }
        }
        const ids = [...document.querySelectorAll('[id]')].map((element) => element.id)
        const duplicates = ids.filter((id, position) => ids.indexOf(id) !== position)
        const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((heading) => Number(heading.tagName[1]))
        const headingSkips = headings.filter((level, position) => position > 0 && level > headings[position - 1] + 1)
        const sections = ['home','about','experience','skills','projects','education','contact']
        const imageResponses = await Promise.all([...document.images].map(async (image) => {
          try {
            return { source: image.src, ok: (await fetch(image.src)).ok }
          } catch {
            return { source: image.src, ok: false }
          }
        }))
        return {
          innerWidth,
          documentScrollWidth: document.documentElement.scrollWidth,
          bodyScrollWidth: document.body.scrollWidth,
          menu: rect('.menu-toggle'),
          header: rect('.site-header__inner'),
          portrait: rect('.hero__portrait-wrap'),
          heroContent: rect('.hero__content'),
          incompleteImages: [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.src),
          failedImageRequests: imageResponses.filter((response) => !response.ok).map((response) => response.source),
          duplicateIds: [...new Set(duplicates)],
          headingSkips,
          missingSections: sections.filter((id) => !document.getElementById(id)),
          title: document.title,
        }
      })()`,
    })

    const menuTest = await client.send('Runtime.evaluate', {
      returnByValue: true,
      awaitPromise: true,
      expression: `(async () => {
        const button = document.querySelector('.menu-toggle')
        if (getComputedStyle(button).display === 'none') return { applicable: false }
        button.click()
        await new Promise((resolve) => setTimeout(resolve, 100))
        const opened = button.getAttribute('aria-expanded') === 'true'
        const focusedFirstLink = document.activeElement === document.querySelector('#primary-navigation a')
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        await new Promise((resolve) => setTimeout(resolve, 100))
        return {
          applicable: true,
          opened,
          focusedFirstLink,
          closedOnEscape: button.getAttribute('aria-expanded') === 'false',
          focusRestored: document.activeElement === button,
        }
      })()`,
    })

    const screenshot = await client.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false })
    await mkdir(path.join(process.cwd(), '.cache', 'cdp-screenshots'), { recursive: true })
    await writeFile(
      path.join(process.cwd(), '.cache', 'cdp-screenshots', `${viewport.name}.png`),
      Buffer.from(screenshot.data, 'base64'),
    )

    client.socket.close()
    const metrics = evaluation.result.value
    const essentialRects = [metrics.header, metrics.portrait, metrics.heroContent].filter(Boolean)
    const essentialContentFits = essentialRects.every((bounds) => bounds.left >= -1 && bounds.right <= viewport.width + 1)
    return {
      viewport: `${viewport.width}x${viewport.height}`,
      ...metrics,
      essentialContentFits,
      horizontalOverflow: metrics.documentScrollWidth > viewport.width || metrics.bodyScrollWidth > viewport.width,
      mobileMenu: menuTest.result.value,
      runtimeErrors: client.runtimeErrors,
    }
  } finally {
    if (browser.exitCode === null) {
      browser.kill()
      await Promise.race([
        new Promise((resolve) => browser.once('exit', resolve)),
        delay(2000),
      ])
    }
    await rm(userDataDir, { recursive: true, force: true }).catch(() => undefined)
  }
}

const results = []
for (const [index, viewport] of viewports.entries()) {
  results.push(await checkViewport(viewport, index))
}

console.log(JSON.stringify(results, null, 2))

const failed = results.some((result) =>
  result.horizontalOverflow ||
  !result.essentialContentFits ||
  result.failedImageRequests.length > 0 ||
  result.duplicateIds.length > 0 ||
  result.headingSkips.length > 0 ||
  result.missingSections.length > 0 ||
  result.runtimeErrors.length > 0 ||
  (result.mobileMenu.applicable && Object.entries(result.mobileMenu).some(([key, value]) => key !== 'applicable' && value !== true))
)

if (failed) process.exitCode = 1
