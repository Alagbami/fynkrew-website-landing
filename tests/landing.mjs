import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, sep, extname } from 'node:path'

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' })
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.pdf':'application/pdf','.svg':'image/svg+xml'}
const server=createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname
  const file=resolve('out','.'+path+(path.endsWith('/')?'index.html':''))
  try{
    if(!file.startsWith(resolve('out')+sep)) throw Error()
    const bytes=await readFile(file)
    res.writeHead(200,{'Content-Type':types[extname(file)]??'text/plain'}).end(bytes)
  }catch{res.writeHead(404).end()}
})
await new Promise(done=>server.listen(0,'127.0.0.1',done))
const origin='http://127.0.0.1:'+server.address().port
try {
  const page = await browser.newPage({ baseURL: origin })
  page.setDefaultTimeout(6000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.route('**/*', route=>{
    const url=new URL(route.request().url())
    if(url.origin!==origin || url.pathname.startsWith('/api/')){
      errors.push(url.pathname)
      return route.abort()
    }
    return route.continue()
  })
  await page.goto('/')
  await page.getByText('Start the tour').click()
  await page.getByText('Invite your team', { exact: true }).first().click()
  await page.getByText('Give colleagues dashboard access').waitFor()
  await page.getByText('Next task').click()
  await page.getByText('Build your employee directory').waitFor()
  const [pdf] = await Promise.all([
    page.waitForEvent('download'),
    page.getByText('Download guide (PDF)').click(),
  ])
  assert.equal(await pdf.failure(), null)
  const app=new URL(process.env.EMPLOYER_ORIGIN || 'http://localhost:5173')
  assert.equal(await page.getByText('Create workspace',{exact:true}).getAttribute('href'),app.origin+'/register')
  await page.getByText('User guide').click()
  await page.frameLocator('iframe').getByText('Your first sign-in').waitFor()
  await page.goto('/')
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 860 })
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(width))
    if (width < 900) await page.getByRole('combobox').selectOption('4')
  }
  await page.getByText('Try a practice payroll').waitFor()
  await page.getByText('See how to join').click()
  await page.locator('summary').first().click()
  await page.getByText('Use the link in your invitation', { exact: false }).waitFor()
  assert.equal(await page.getByRole('link',{name:'Sign in',exact:true}).getAttribute('href'),app.origin+'/signin')
  assert.deepEqual(errors, [])
  console.log('Landing page checks passed')
} finally {
  await browser.close()
  await server.close()
}
