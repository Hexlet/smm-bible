// Яндекс Метрика, https://yandex.ru/support/metrica/ru/code/counter-initialize:
// каждая страница загружается целиком, поэтому просмотр отправляет сам счётчик.
const counterId = 114655714

type Ym = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number }

declare global {
  interface Window {
    ym?: Ym
  }
}

// Локальный просмотр не должен попадать в статистику.
if (import.meta.env.PROD && location.hostname === new URL(import.meta.env.SITE).hostname) {
  const ym: Ym = (...args) => {
    ;(ym.a ??= []).push(args)
  }
  ym.l = Date.now()
  window.ym = ym

  const script = document.createElement('script')
  script.async = true
  script.src = `https://mc.yandex.ru/metrika/tag.js?id=${counterId}`
  document.head.append(script)

  ym(counterId, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: 'dataLayer',
    accurateTrackBounce: true,
    trackLinks: true,
  })
}

export {}
