import { DEFAULT_LOCALE, messagesByLocale, type Locale, type Messages } from './messages'

export function useLocale(): Locale {
  return DEFAULT_LOCALE
}

export function useMessages(): Messages {
  const locale = useLocale()
  return messagesByLocale[locale]
}
