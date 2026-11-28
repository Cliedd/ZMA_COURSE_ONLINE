import { describe, it, expect, beforeAll, beforeEach } from 'vitest'
import { i18n, formatDate, formatDuration, formatPrice, LOCALE_STORAGE_KEY, setLocale } from './index'
import en from './en.json'
import fr from './fr.json'

function leafPaths(value: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key
    return typeof child === 'object' && child !== null && !Array.isArray(child)
      ? leafPaths(child as Record<string, unknown>, path)
      : [path]
  })
}

beforeAll(async () => {
  if (!i18n.isInitialized) await i18n.init()
})

beforeEach(async () => {
  await setLocale('en')
  if (!document.querySelector('meta[name="description"]')) {
    const meta = document.createElement('meta')
    meta.name = 'description'
    document.head.append(meta)
  }
})

describe('i18n', () => {
  it('démarre en anglais (langue par défaut)', () => {
    expect(i18n.language).toBe('en')
  })

  it('traduit une clé existante', () => {
    expect(i18n.t('nav.catalogue')).toBe('Courses')
  })

  it('renvoie la clé pour une traduction manquante, sans planter', () => {
    expect(i18n.t('cle.qui.nexiste.pas')).toBe('cle.qui.nexiste.pas')
  })

  it('expose les libellés de la navigation mobile', () => {
    expect(i18n.t('nav.mobile.explore')).toBe('Explore')
    expect(i18n.t('nav.mobile.myCourses')).toBe('My courses')
  })

  it('expose les textes de la page 404', () => {
    expect(i18n.t('notFound.title')).toContain("can't be found")
  })

  it('bascule vers le français et traduit correctement', async () => {
    await i18n.changeLanguage('fr')
    expect(i18n.t('nav.catalogue')).toBe('Formations')
    await i18n.changeLanguage('en')
  })

  it('garde les mêmes clés dans les deux langues', () => {
    expect(leafPaths(en).sort()).toEqual(leafPaths(fr).sort())
  })

  it('persiste la langue sélectionnée et actualise la langue et les métadonnées du document', async () => {
    await setLocale('fr')
    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('fr')
    expect(document.documentElement.lang).toBe('fr')
    expect(document.title).toBe(fr.document.title)
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(fr.document.description)

    await setLocale('en')
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe(en.document.title)
  })
})

describe('formatage', () => {
  it('formate un prix en dollars, à l\'anglaise', () => {
    expect(formatPrice(18)).toMatch(/\$18/)
  })

  it('formate une date en anglais', () => {
    expect(formatDate('2026-03-14T10:00:00Z')).toContain('March')
  })

  it('formate une durée en heures', () => {
    expect(formatDuration(42)).toContain('42')
  })

  it('formate une durée courte en minutes', () => {
    expect(formatDuration(0.5)).toContain('30')
  })

  it('adapte les formats de prix et de date au français sans changer la devise', async () => {
    await i18n.changeLanguage('fr')
    expect(formatPrice(18.5)).toMatch(/18,50/)
    expect(formatPrice(18.5)).toMatch(/US/)
    expect(formatDate('2026-03-14T10:00:00Z')).toContain('mars')
    expect(formatDuration(42)).toContain('42')
    await i18n.changeLanguage('en')
  })
})
