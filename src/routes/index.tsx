import { createFileRoute } from '@tanstack/react-router';
import { Noroyesh } from '@/components/noroyesh/app';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { tab?: string; period?: string } => ({
    ...(typeof search['tab'] === 'string' ? { tab: search['tab'] } : {}),
    ...(typeof search['period'] === 'string' ? { period: search['period'] } : {}),
  }),
  head: () => ({ meta: [
    { title: 'نورویش | بازی کن، لبخند بساز' },
    { name: 'description', content: 'دنیای بازی و چالش نورویش؛ پازل حل کن، در لیگ رقابت کن و در انتخاب خیریه همراه ما باش.' },
    { property: 'og:title', content: 'نورویش | بازی کن، لبخند بساز' },
    { property: 'og:description', content: 'هر بازی، یک فرصت برای برنده شدن و ساختن یک لبخند.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Noroyesh,
});
