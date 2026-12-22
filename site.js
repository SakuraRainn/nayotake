const root = document.documentElement
const languages = document.querySelectorAll('.languages button')
const params = new URLSearchParams(location.search)

// Keep old links to the one-page preview useful.
if (document.body.classList.contains('index')) {
  const legacy = { guild: 'guild', covenant: 'covenant', judges: 'judges', rulings: 'rulings', register: 'shops' }
  const section = location.hash.slice(1)
  if (Object.hasOwn(legacy, section)) location.replace(legacy[section] + '.html' + location.search)
}

const translations = Array.from(document.querySelectorAll('[data-zh]'), element => ({
  element,
  english: Array.from(element.childNodes),
  englishHref: element.getAttribute('href')
}))

function setLanguage(chinese) {
  root.lang = chinese ? 'zh' : 'en'
  for (const button of languages) {
    button.setAttribute('aria-pressed', button.lang === root.lang)
  }
  for (const { element, english, englishHref } of translations) {
    if (chinese) element.textContent = element.dataset.zh
    else element.replaceChildren(...english)
    if (element.dataset.zhHref) element.href = chinese ? element.dataset.zhHref : englishHref
  }
  for (const link of document.links) {
    if (link.getAttribute('href').startsWith('#') || link.origin !== location.origin) continue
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
if (params.get('lang') === 'zh') setLanguage(true)
