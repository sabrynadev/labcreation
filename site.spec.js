import { expect, test } from '@playwright/test'

const viewports = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]
const pages = [
  ['/', 'Pequenas formas de vida. Grandes transformações.'],
  ['/sobre', 'Ciência aplicada à criação.'],
  ['/produtos', 'Precisão em cada detalhe.'],
  ['/solucoes', 'Da entomologia ao campo.'],
  ['/contato', 'Fale com a Lab Creation.'],
  ['/404', 'Página não encontrada.'],
  ['/rota-inexistente', 'Página não encontrada.'],
  ['/produtos/slug-inexistente', 'Página não encontrada.'],
]

test('entrega todas as rotas, navegação e links oficiais', async ({ page }) => {
  const failures = []
  page.on('pageerror', (error) => failures.push(error.message))
  for (const [route, name] of pages) {
    await page.goto(route)
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  }
  await page.getByRole('link', { name: 'Voltar ao início' }).click()
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Sobre', exact: true }).click()
  await expect(page.getByRole('link', { name: 'Sobre', exact: true })).toHaveAttribute('aria-current', 'page')
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Contato' }).click()
  await expect(page.getByRole('link', { name: 'Como chegar' })).toHaveAttribute('href', /google\.com\/maps\/search.*Guilherme/)
  await expect(page.getByRole('link', { name: '@labcreation.bio' })).toHaveAttribute('href', 'https://www.instagram.com/labcreation.bio/')
  await expect(page.getByRole('link', { name: 'Falar com a Lab Creation pelo WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/5519991090897\?text=/)
  expect(failures).toEqual([])
})

test('pesquisa e filtra linhas confirmadas, com contagem e estado vazio', async ({ page }) => {
  await page.goto('/produtos')
  await expect(page.getByRole('status')).toContainText('3 linhas')
  await page.getByRole('searchbox').pressSequentially('entomologicas', { delay: 25 })
  await expect(page.getByRole('status')).toContainText('1 linha')
  await page.getByLabel('Categoria', { exact: true }).selectOption('acaros')
  await expect(page.getByRole('heading', { name: 'Nenhum resultado encontrado.' })).toBeVisible()
  await page.getByRole('button', { name: 'Limpar pesquisa' }).click()
  await expect(page.getByRole('status')).toContainText('3 linhas')
  await page.getByLabel('Categoria', { exact: true }).selectOption('insetos')
  await expect(page.getByRole('heading', { name: 'Criação de insetos' })).toBeVisible()
  await expect(page.getByRole('status')).toContainText('1 linha')
  await page.getByRole('link', { name: 'Solicitar orçamento', exact: true }).last().click()
  await expect(page.getByLabel('Produto de interesse')).toHaveValue('Criação de insetos')
})

test('valida o orçamento e só prepara a mensagem do WhatsApp', async ({ page }) => {
  await page.goto('/contato#orcamento')
  await page.evaluate(() => { window.open = (url) => { window.labQuoteUrl = url; return null } })
  const submit = page.getByRole('button', { name: 'Solicitar orçamento pelo WhatsApp' })
  await submit.click()
  await expect(page.getByText('Informe seu nome.')).toBeVisible()
  await expect(page.getByLabel('Nome', { exact: true })).toBeFocused()
  await page.getByLabel('Nome', { exact: true }).fill('Pessoa de Teste')
  await page.getByLabel('Empresa ou instituição').fill('Equipe de Teste')
  await page.getByLabel('Produto de interesse').selectOption('Gaiolas entomológicas')
  await page.getByLabel('Quantidade').fill('2')
  await page.getByLabel('Cidade', { exact: true }).fill('São Paulo')
  await page.getByLabel('Estado', { exact: true }).selectOption('SP')
  await page.getByLabel('Mensagem', { exact: true }).fill('Gostaria de saber mais.')
  await submit.click()
  const redirected = new URL(await page.evaluate(() => window.labQuoteUrl))
  expect(redirected.origin + redirected.pathname).toBe('https://wa.me/5519991090897')
  expect(redirected.searchParams.get('text')).toContain('Cidade/UF: São Paulo/SP')
  expect(redirected.searchParams.get('text')).toContain('Quantidade: 2')
  await expect(page.getByRole('status')).toContainText('Mensagem preparada')
})

test('menu mobile permite navegação, Escape e restaura o foco', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Abrir menu' })
  await menu.click()
  await expect(page.getByRole('button', { name: 'Fechar menu' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(menu).toBeFocused()
  await menu.click()
  await page.getByRole('dialog').getByRole('link', { name: 'Soluções' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Da entomologia')
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('ScrollTrigger revela as seções e a rolagem volta pelo histórico', async ({ page }) => {
  await page.goto('/')
  const sub = page.locator('#sobre-titulo [data-line] > span')
  await expect.poll(() => sub.evaluate((el) => getComputedStyle(el).transform)).not.toBe('none')
  await page.locator('#conheca').scrollIntoViewIfNeeded()
  await expect.poll(() => sub.evaluate((el) => getComputedStyle(el).transform)).toBe('none')
  await page.locator('.section-leading').getByRole('link').scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => scrollY)
  await page.getByRole('link', { name: 'Conheça as aplicações' }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
  await page.goBack()
  await expect.poll(() => page.evaluate((position) => Math.abs(scrollY - position), before)).toBeLessThan(90)
})

test('preferência por movimento reduzido preserva conteúdo e navegação por teclado', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('.preloader')).toHaveCount(0)
  await expect(page.locator('.hero-word').first()).toHaveCSS('transform', 'none')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})

test('home, catálogo e contato cabem nas nove larguras', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of ['/', '/produtos', '/contato']) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
      expect(scrollWidth, path + ' a ' + width + ' px').toBeLessThanOrEqual(width)
    }
  }
})

test('produto, catálogo, especificações e galeria funcionam com dados de teste isolados', async ({ page }) => {
  const image = { src: '/images/wing.webp', alt: 'Foto de teste 1', width: 1536, height: 1024 }
  const fixture = [{
    slug: 'produto-qa', name: 'Produto QA', category: 'gaiolas', summary: 'Resumo de teste', description: 'Descrição de teste.',
    materials: 'Material QA', images: [image, { ...image, src: '/images/hero.webp', alt: 'Foto de teste 2' }],
  }]
  await page.route('**/src/data/products.js', async (route) => {
    const response = await route.fetch()
    await route.fulfill({ response, body: (await response.text()).replace('export const products = []', 'export const products = ' + JSON.stringify(fixture)) })
  })
  await page.goto('/produtos')
  await page.getByRole('link', { name: 'Ver detalhes' }).click()
  await expect(page.getByRole('heading', { name: 'Produto QA', level: 1 })).toBeVisible()
  await expect(page.getByText('Material QA')).toBeVisible()
  await expect(page.getByText('Dimensões', { exact: true })).toHaveCount(0)
  await page.getByRole('button', { name: 'Ampliar foto 1 de Produto QA' }).click()
  await expect(page.getByRole('button', { name: 'Fechar ampliação' })).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('dialog').getByRole('img', { name: 'Foto de teste 2' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  const quote = page.getByRole('link', { name: 'Solicitar orçamento', exact: true }).last()
  const url = new URL(await quote.getAttribute('href'))
  expect(url.searchParams.get('text')).toContain('Conheci o produto Produto QA pelo site')
})
