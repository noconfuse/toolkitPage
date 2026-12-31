'use client';

import * as React from 'react';
import NextLink from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { TOOLS, type Tool } from '@/lib/tools-registry';
import type { ToolGuide } from '@/lib/tool-guides';

// 工具页「可见正文」区：追加在 ToolWorkbench 下方（一屏工具之后向下滚动可见）。
// 包含：简介 / 使用方法 / 适用场景 / 小贴士 / 常见问题 / 相关工具。
// 正文直接写进静态 HTML，供搜索引擎收录；不改动 ToolWorkbench 两列布局约束。
//
// 说明：'use client' 只是为了 MUI sx / 主题上下文，构建时仍会被预渲染成 HTML。

export default function ToolArticle({ tool, guide }: { tool: Tool; guide: ToolGuide }) {
  const related = (guide.related ?? [])
    .map((id) => TOOLS.find((t) => t.id === id))
    .filter((t): t is Tool => Boolean(t) && t!.id !== tool.id);

  return (
    <Box
      component="article"
      aria-labelledby="tool-article-title"
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        px: { xs: 2, md: 3 },
        py: { xs: 4, md: 6 },
      }}
    >
      <Box sx={{ maxWidth: 860, mx: 'auto' }}>
        {/* 使用指南页标题 + 返回工具的入口 */}
        <Stack
          direction="row"
          sx={{ alignItems: 'baseline', justifyContent: 'space-between', gap: 2, mb: 2 }}
        >
          <Typography
            id="tool-article-title"
            component="h1"
            variant="h3"
            sx={{ fontSize: { xs: 22, md: 28 } }}
          >
            {tool.title}使用指南
          </Typography>
          <MuiLink
            component={NextLink}
            href={tool.href}
            underline="hover"
            sx={{
              fontSize: 13,
              fontWeight: 500,
              color: 'primary.main',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            打开工具 →
          </MuiLink>
        </Stack>
        <Stack spacing={1.5} sx={{ mb: 5 }}>
          {guide.intro.map((p, i) => (
            <Typography
              key={i}
              variant="body1"
              sx={{ color: 'text.secondary', fontSize: 16, lineHeight: 1.75 }}
            >
              {p}
            </Typography>
          ))}
        </Stack>

        {/* 使用方法 */}
        <SectionTitle index="01" title="使用方法" />
        <Box
          component="ol"
          sx={{ m: 0, p: 0, listStyle: 'none', mb: 5 }}
        >
          {guide.steps.map((step, i) => (
            <Box
              component="li"
              key={i}
              sx={{
                display: 'flex',
                gap: 2,
                alignItems: 'flex-start',
                pb: 1.5,
                mb: 1.5,
                borderBottom: i === guide.steps.length - 1 ? 0 : 1,
                borderColor: 'rgba(15, 31, 29, 0.06)',
              }}
            >
              <Box
                aria-hidden
                sx={{
                  flexShrink: 0,
                  width: 24,
                  height: 24,
                  mt: 0.25,
                  borderRadius: '50%',
                  border: 1,
                  borderColor: 'divider',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-geist-mono)',
                  fontSize: 12,
                  color: 'primary.main',
                }}
              >
                {i + 1}
              </Box>
              <Typography
                variant="body1"
                sx={{ fontSize: 15, lineHeight: 1.75, color: 'text.primary' }}
              >
                {step}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* 适用场景 */}
        <SectionTitle index="02" title="适用场景" />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 1.5,
            mb: 5,
          }}
        >
          {guide.scenarios.map((s) => (
            <Box
              key={s.title}
              sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                bgcolor: 'background.paper',
                px: 2,
                py: 1.75,
              }}
            >
              <Typography
                component="h3"
                variant="subtitle1"
                sx={{ fontSize: 15, fontWeight: 600, mb: 0.75 }}
              >
                {s.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.7 }}
              >
                {s.desc}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* 小贴士 */}
        {guide.tips && guide.tips.length > 0 && (
          <>
            <SectionTitle index="03" title="小贴士" />
            <Box
              sx={{
                borderRadius: 1,
                border: 1,
                borderColor: 'divider',
                bgcolor: 'rgba(15, 61, 58, 0.04)',
                px: 2,
                py: 1.75,
                mb: 5,
              }}
            >
              <Stack spacing={1} component="ul" sx={{ m: 0, pl: 2.25 }}>
                {guide.tips.map((t, i) => (
                  <Typography
                    key={i}
                    component="li"
                    variant="body2"
                    sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.7 }}
                  >
                    {t}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </>
        )}

        {/* 常见问题（与页面内 FAQPage JSON-LD 对应，正文必须可见） */}
        {tool.faq && tool.faq.length > 0 && (
          <>
            <SectionTitle index={guide.tips?.length ? '04' : '03'} title="常见问题" />
            <Stack
              spacing={2.5}
              sx={{ mb: 5 }}
              divider={<Box sx={{ borderTop: 1, borderColor: 'rgba(15, 31, 29, 0.06)' }} />}
            >
              {tool.faq.map((f) => (
                <Box key={f.q}>
                  <Typography
                    component="h3"
                    variant="subtitle1"
                    sx={{ fontSize: 15, fontWeight: 600, mb: 0.75 }}
                  >
                    {f.q}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.75 }}
                  >
                    {f.a}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </>
        )}

        {/* 相关工具 */}
        {related.length > 0 && (
          <>
            <SectionTitle
              index={guide.tips?.length ? '05' : '04'}
              title="相关工具"
            />
            <Stack
              component="ul"
              spacing={0}
              sx={{ m: 0, p: 0, listStyle: 'none', mb: 4 }}
            >
              {related.map((t) => (
                <MuiLink
                  key={t.id}
                  component={NextLink}
                  href={t.href}
                  underline="none"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    py: 1.75,
                    borderTop: 1,
                    borderColor: 'rgba(15, 31, 29, 0.06)',
                    color: 'inherit',
                    transition: 'padding-inline 160ms ease',
                    '&:last-of-type': { borderBottom: 1, borderColor: 'rgba(15, 31, 29, 0.06)' },
                    '&:hover': { pl: 1.25 },
                    '&:hover .related-arrow': { color: 'primary.main', transform: 'translateX(3px)' },
                  }}
                >
                  <Box sx={{ display: 'flex', color: 'text.secondary', fontSize: 20 }}>
                    {t.icon}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 14 }}>
                      {t.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: 'text.secondary', display: 'block', mt: 0.25 }}
                    >
                      {t.description}
                    </Typography>
                  </Box>
                  <ArrowForwardIcon
                    className="related-arrow"
                    sx={{
                      fontSize: 16,
                      color: 'text.disabled',
                      transition: 'transform 160ms ease, color 160ms ease',
                    }}
                  />
                </MuiLink>
              ))}
            </Stack>
          </>
        )}

        {/* 零上传说明入口 */}
        <Box
          sx={{
            borderTop: 1,
            borderColor: 'divider',
            pt: 3,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: 13 }}>
            本工具的文件处理全部在你的浏览器内完成，文件不会上传到服务器。
          </Typography>
          <MuiLink
            component={NextLink}
            href="/no-upload"
            underline="hover"
            sx={{
              fontSize: 13,
              fontWeight: 500,
              color: 'primary.main',
              whiteSpace: 'nowrap',
            }}
          >
            如何验证「零上传」→
          </MuiLink>
        </Box>
      </Box>
    </Box>
  );
}

function SectionTitle({ index, title }: { index: string; title: string }) {
  return (
    <Stack direction="row" spacing={1.25} sx={{ mb: 2, alignItems: 'baseline' }}>
      <Typography
        variant="overline"
        sx={{ color: 'primary.main', fontFamily: 'var(--font-geist-mono)' }}
      >
        §{index}
      </Typography>
      <Typography component="h2" variant="h4" sx={{ fontSize: { xs: 18, md: 20 }, fontWeight: 500 }}>
        {title}
      </Typography>
    </Stack>
  );
}
