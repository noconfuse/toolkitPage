'use client';

import * as React from 'react';
import NextLink from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MuiLink from '@mui/material/Link';

export default function Footer() {
  return (
    <Box
      component="footer"
      role="contentinfo"
      sx={{
        py: 4,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            fontFamily: 'var(--font-geist-mono)',
          }}
        >
          © {new Date().getFullYear()} Zelk · made local
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 3,
            rowGap: 1,
            fontSize: 13,
            color: 'text.secondary',
          }}
        >
          <MuiLink component={NextLink} href="/no-upload" color="inherit">
            零上传
          </MuiLink>
          <MuiLink component={NextLink} href="/about" color="inherit">
            关于
          </MuiLink>
          <MuiLink component={NextLink} href="/tools" color="inherit">
            工具
          </MuiLink>
          <MuiLink component={NextLink} href="/guides" color="inherit">
            指南
          </MuiLink>
          <MuiLink component={NextLink} href="/privacy" color="inherit">
            隐私
          </MuiLink>
          <MuiLink component={NextLink} href="/terms" color="inherit">
            条款
          </MuiLink>
          <MuiLink
            href="/llms.txt"
            target="_blank"
            rel="noopener"
            color="inherit"
          >
            llms.txt
          </MuiLink>
        </Box>
      </Box>
    </Box>
  );
}