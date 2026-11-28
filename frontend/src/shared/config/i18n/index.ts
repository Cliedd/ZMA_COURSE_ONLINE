import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from './fr.json'
import en from './en.json'

export const SUPPORTED_LOCALES = ['fr', 'en'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const LOCALE_STORAGE_KEY = 'zma-locale'
const localeCodes: Record<Locale, string> = { en: 'en-US', fr: 'fr-FR' }

function isSupportedLocale(value: string | null): value is Locale {
  return value !== null && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

function currentLocale(): Locale {
  const language = i18next.resolvedLanguage || i18next.language || 'en'
  return language.startsWith('fr') ? 'fr' : 'en'
}

function readStoredLocale(): Locale {
  const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(LOCALE_STORAGE_KEY) : null
  return isSupportedLocale(raw) ? raw : 'en'
}

/** Anglais et français (chantier 5). L'anglais est la langue par défaut/primaire ; la
 * langue initiale est relue depuis localStorage, avec repli sur l'anglais si rien n'est
 * stocké. */
void i18next.use(initReactI18next).init({
  resources: { fr: { translation: fr }, en: { translation: en } },
  lng: readStoredLocale(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
})

export const i18n = i18next

function syncDocumentLocale(language = currentLocale()): void {
  if (typeof document === 'undefined') return

  document.documentElement.lang = language
  document.title = i18next.t('document.title', { lng: language })
  document.querySelector<HTMLMetaElement>('meta[name="description"]')
    ?.setAttribute('content', i18next.t('document.description', { lng: language }))
}

i18next.on('languageChanged', (language) => {
  syncDocumentLocale(language.startsWith('fr') ? 'fr' : 'en')
})
syncDocumentLocale()

/** Change la langue active, synchronise le document et persiste le choix. */
export async function setLocale(next: Locale): Promise<void> {
  if (typeof localStorage !== 'undefined') localStorage.setItem(LOCALE_STORAGE_KEY, next)
  await i18next.changeLanguage(next)
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(localeCodes[currentLocale()], {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount)
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat(localeCodes[currentLocale()], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso))
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat(localeCodes[currentLocale()], {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(localeCodes[currentLocale()]).format(value)
}

export function formatDuration(hours: number): string {
  const isMinutes = hours < 1
  return new Intl.NumberFormat(localeCodes[currentLocale()], {
    style: 'unit',
    unit: isMinutes ? 'minute' : 'hour',
    unitDisplay: 'short',
    maximumFractionDigits: 0,
  }).format(isMinutes ? Math.round(hours * 60) : Math.round(hours))
}
