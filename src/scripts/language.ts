import type { Section } from '../navigation'

const root = document.documentElement
const languages = document.querySelectorAll<HTMLButtonElement>('.languages button')

// Preserve links to sections from the original one-page site.
if (document.body.classList.contains('index')) {
  const legacy = new Map<string, Section>([
    ['guild', 'guild'], ['covenant', 'covenant'], ['judges', 'judges'],
    ['rulings', 'rulings'], ['register', 'shops'],
  ])
  const page = legacy.get(location.hash.slice(1))
  if (page) location.replace(page + '.html' + location.search)
}

// Keep the English nodes so switching back restores inline markup too.
const translations = Array.from(document.querySelectorAll<HTMLElement>('[data-zh]'), element => ({
  element,
  english: Array.from(element.childNodes),
  englishHref: element.getAttribute('href'),
}))

function setLanguage(chinese: boolean) {
  root.lang = chinese ? 'zh' : 'en'
  for (const button of languages) {
    button.setAttribute('aria-pressed', String(button.lang === root.lang))
  }
  for (const { element, english, englishHref } of translations) {
    if (chinese) element.textContent = element.dataset.zh ?? ''
    else element.replaceChildren(...english)
    if (englishHref && element.dataset.zhHref) {
      element.setAttribute('href', chinese ? element.dataset.zhHref : englishHref)
    }
  }
  for (const link of document.links) {
    if (link.getAttribute('href')?.startsWith('#') || link.origin !== location.origin) continue
    const url = new URL(link.href)
    if (chinese) url.searchParams.set('lang', 'zh')
    else url.searchParams.delete('lang')
    link.href = url.href
  }
}

for (const button of languages) {
  button.onclick = () => {
    if (button.lang === root.lang) return
    const chinese = button.lang === 'zh'
    setLanguage(chinese)
    const url = new URL(location.href)
    if (chinese) url.searchParams.set('lang', 'zh')
    else url.searchParams.delete('lang')
    if (location.protocol !== 'file:') history.replaceState(null, '', url)
  }
}
if (new URLSearchParams(location.search).get('lang') === 'zh') setLanguage(true)
