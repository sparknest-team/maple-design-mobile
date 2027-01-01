import { computed } from 'vue'
import {
  defaultCarouselGoto,
  defaultCarouselLabel,
  defaultCarouselNext,
  defaultCarouselPrevious,
  defaultCarouselSlide,
} from '../locale/defaults/carousel'
import { useI18n } from '../locale/runtime'

const carouselDefaults: Record<string, string> = {
  'carousel.label': defaultCarouselLabel,
  'carousel.previous': defaultCarouselPrevious,
  'carousel.next': defaultCarouselNext,
  'carousel.slide': defaultCarouselSlide,
  'carousel.goto': defaultCarouselGoto,
}

export function useCarouselLocale() {
  const { message } = useI18n(carouselDefaults)
  const text = (key: string) => String(message<string>(key))
  return computed(() => ({
    label: text('carousel.label'),
    previous: text('carousel.previous'),
    next: text('carousel.next'),
    slide: (index: number, total: number) =>
      text('carousel.slide').replace('{index}', String(index)).replace('{total}', String(total)),
    goto: (index: number) => text('carousel.goto').replace('{index}', String(index)),
  }))
}
