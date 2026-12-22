export const menu = [
  { page: 'guild', en: 'Guild', zh: '行会' },
  { page: 'covenant', en: 'Covenant', zh: '约法' },
  { page: 'judges', en: 'Judges', zh: '判官' },
  { page: 'rulings', en: 'Rulings', zh: '裁定' },
  { page: 'shops', en: 'Shop list', zh: '机场名单' },
  { page: 'audits', en: 'Audit results', zh: '审核结果' },
] as const

export type Section = typeof menu[number]['page']
export type Page = 'index' | Section

export const titles: Record<Page, { en: string; zh: string }> = {
  index: { en: 'The Nayotake Guild', zh: '柔竹行会' },
  guild: { en: 'About the guild', zh: '关于行会' },
  covenant: { en: 'The covenant', zh: '行会约法' },
  judges: { en: 'Judges', zh: '判官' },
  rulings: { en: 'Rulings', zh: '裁定' },
  shops: { en: 'Shop list', zh: '机场名单' },
  audits: { en: 'Audit results', zh: '审核结果' },
}
