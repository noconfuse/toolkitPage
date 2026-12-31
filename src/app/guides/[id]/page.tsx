import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Box from '@mui/material/Box';
import { SITE_URL } from '@/lib/site-config';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/json-ld';
import { TOOLS } from '@/lib/tools-registry';
import { TOOL_GUIDES } from '@/lib/tool-guides';
import ToolArticle from '@/components/tools/ToolArticle';

// 纯静态导出：14 个工具的指南页在构建期全部生成
export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((t) => ({ id: t.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const tool = TOOLS.find((t) => t.id === params.id);
  if (!tool) return {};
  const title = `${tool.title}使用指南`;
  const description = tool.longDescription;
  return {
    title,
    description,
    keywords: tool.keywords,
    alternates: { canonical: `${SITE_URL}/guides/${tool.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/guides/${tool.id}`,
      type: 'article',
    },
  };
}

export default function GuidePage({ params }: { params: { id: string } }) {
  const tool = TOOLS.find((t) => t.id === params.id);
  const guide = tool ? TOOL_GUIDES[tool.id] : undefined;
  if (!tool || !guide) notFound();

  const breadcrumb = breadcrumbJsonLd([
    { name: '首页', href: '/' },
    { name: '使用指南', href: '/guides' },
    { name: tool.title, href: `/guides/${tool.id}` },
  ]);
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `${tool.title}使用方法`,
    description: tool.longDescription,
    url: `${SITE_URL}/guides/${tool.id}`,
    step: guide.steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text: s,
    })),
    tool: [
      {
        '@type': 'HowToTool',
        name: 'Zelk',
        url: `${SITE_URL}${tool.href}`,
      },
    ],
  };

  return (
    <Box>
      <ToolArticle tool={tool} guide={guide} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {tool.faq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(tool.faq)) }}
        />
      )}
    </Box>
  );
}
