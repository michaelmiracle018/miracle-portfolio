import Home from '@/features/home';
import { createFileRoute } from '@tanstack/react-router';
``;

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Miracle  — Portfolio' },
      {
        name: 'description',
        content:
          'Ghana-based shop fitting and interior finishing company specialising in drywall, acoustic ceilings, skimming, painting, operable walls and automatic doors.',
      },
    ],
  }),
  component: Home,
});
