import { DEFAULT_LOCALE, messagesByLocale, type Locale, type Messages } from './messages'
import { useFakeAppStore } from '../store/fake-app-store'

export function useLocale(): Locale {
  const { locale } = useFakeAppStore()
  return locale
}

export function useMessages(): Messages {
  const locale = useLocale()
  return messagesByLocale[locale]
}
