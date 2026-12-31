import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

export type LegalBlock = {
  heading: string;
  paras?: string[];
  list?: string[];
};

/**
 * 隐私政策 / 使用条款共用的排版骨架：刊头 + 分节正文（最多 760px 宽）。
 * 纯静态内容，构建时直接输出为 HTML。
 */
export default function LegalDoc({
  overline,
  title,
  summary,
  updated,
  blocks,
}: {
  overline: string;
  title: string;
  summary: string;
  updated: string;
  blocks: LegalBlock[];
}) {
  return (
    <Box>
      <Box sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 3, md: 4 } }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'center' }}>
          <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main' }} />
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', fontFamily: 'var(--font-geist-mono)' }}
          >
            {overline}
          </Typography>
        </Stack>
        <Typography
          component="h1"
          variant="h3"
          sx={{ fontSize: { xs: 34, md: 52 }, fontWeight: 500, letterSpacing: '-0.02em' }}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          sx={{ mt: 2, maxWidth: 720, color: 'text.secondary', fontSize: 16, lineHeight: 1.75 }}
        >
          {summary}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            mt: 1.5,
            color: 'text.secondary',
            fontFamily: 'var(--font-geist-mono)',
          }}
        >
          最后更新：{updated}
        </Typography>
      </Box>

      {blocks.map((b, i) => (
        <Box
          key={b.heading}
          component="section"
          sx={{
            pt: { xs: 4, md: 5 },
            pb: { xs: 3, md: 4 },
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'baseline' }}>
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontFamily: 'var(--font-geist-mono)' }}
            >
              §{String(i + 1).padStart(2, '0')}
            </Typography>
            <Typography component="h2" variant="h5" sx={{ fontWeight: 500 }}>
              {b.heading}
            </Typography>
          </Stack>
          <Stack spacing={1.75} sx={{ maxWidth: 720 }}>
            {b.paras?.map((p, k) => (
              <Typography
                key={k}
                variant="body1"
                sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.8 }}
              >
                {p}
              </Typography>
            ))}
            {b.list && (
              <Box component="ul" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 1 }}>
                {b.list.map((it, k) => (
                  <Typography
                    key={k}
                    component="li"
                    variant="body1"
                    sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.8 }}
                  >
                    {it}
                  </Typography>
                ))}
              </Box>
            )}
          </Stack>
        </Box>
      ))}
    </Box>
  );
}
