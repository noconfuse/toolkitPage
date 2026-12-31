import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiLink from '@mui/material/Link';
import NextLink from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { SITE_URL } from '@/lib/site-config';
import { TOOLS_BY_CATEGORY } from '@/lib/tools-registry';
import { breadcrumbJsonLd } from '@/lib/json-ld';

const TITLE = '使用指南';
const DESCRIPTION =
  '各工具的使用方法、适用场景、能力边界与常见问题，一个工具一篇。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/guides`, type: 'website' },
};

export default function GuidesIndexPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: '首页', href: '/' },
    { name: TITLE, href: '/guides' },
  ]);

  return (
    <Box>
      <Box sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 3, md: 5 } }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'center' }}>
          <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main' }} />
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', fontFamily: 'var(--font-geist-mono)' }}
          >
            §00 · Guides
          </Typography>
        </Stack>
        <Typography
          component="h1"
          variant="h3"
          sx={{ fontSize: { xs: 34, md: 52 }, fontWeight: 500, letterSpacing: '-0.02em' }}
        >
          {TITLE}
        </Typography>
        <Typography
          variant="body1"
          sx={{ mt: 2, maxWidth: 720, color: 'text.secondary', fontSize: 16, lineHeight: 1.75 }}
        >
          {DESCRIPTION}
        </Typography>
      </Box>

      {TOOLS_BY_CATEGORY.map(({ category, tools }) => (
        <Box
          key={category.id}
          component="section"
          sx={{ pt: { xs: 3, md: 4 }, pb: { xs: 2, md: 3 }, borderTop: 1, borderColor: 'divider' }}
        >
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontFamily: 'var(--font-geist-mono)', display: 'block', mb: 1.5 }}
          >
            {category.label}
          </Typography>
          <Stack divider={<Box sx={{ borderTop: 1, borderColor: 'divider' }} />}>
            {tools.map((t) => (
              <MuiLink
                key={t.id}
                component={NextLink}
                href={`/guides/${t.id}`}
                underline="none"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  py: 1.75,
                  color: 'inherit',
                  transition: 'padding-inline 160ms ease',
                  '&:hover': { pl: 1.25 },
                  '&:hover .guide-arrow': { color: 'primary.main', transform: 'translateX(3px)' },
                }}
              >
                <Box sx={{ display: 'flex', color: 'text.secondary', fontSize: 20 }}>{t.icon}</Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 15 }}>
                    {t.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.25 }}>
                    {t.description}
                  </Typography>
                </Box>
                <ArrowForwardIcon
                  className="guide-arrow"
                  sx={{
                    fontSize: 16,
                    color: 'text.disabled',
                    transition: 'transform 160ms ease, color 160ms ease',
                  }}
                />
              </MuiLink>
            ))}
          </Stack>
        </Box>
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </Box>
  );
}
