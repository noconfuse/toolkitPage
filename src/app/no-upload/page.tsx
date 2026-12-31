import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiLink from '@mui/material/Link';
import NextLink from 'next/link';
import { SITE_URL, SITE_NAME } from '@/lib/site-config';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/json-ld';

const TITLE = '零上传证明';
const DESCRIPTION =
  '本站所有工具都在浏览器内运行，文件不会上传。这里给出三种你自己就能当场验证的方法，以及会联网的全部场景清单。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['零上传', '本地处理', '不上传文件', '隐私', '浏览器本地处理', '离线可用'],
  alternates: { canonical: `${SITE_URL}/no-upload` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/no-upload`,
    type: 'website',
  },
};

const REPO_URL = 'https://github.com/noconfuse/toolkitPage';

const VERIFY_STEPS = [
  {
    title: '打开开发者工具',
    desc: '按 F12（macOS 为 ⌥⌘I），或右键页面选「检查」，切到 Network / 网络面板。',
  },
  {
    title: '像平常一样处理一张图或 PDF',
    desc: '在任意工具的页面里选文件、处理、下载，整个过程不要关闭面板。',
  },
  {
    title: '看 Network 面板里有没有上传请求',
    desc: '按 Fetch/XHR 筛选：除了首次使用 AI 工具时的模型下载，不会出现任何把你文件发出去的请求。',
  },
  {
    title: '断开网络再试一次（最直观）',
    desc: '在 Network 面板勾选 Offline（或直接关掉 Wi-Fi），页面已加载后继续上传、处理、下载，功能照常。',
  },
];

const NETWORK_CASES = [
  {
    title: '打开页面时加载静态资源',
    desc: '和所有网站一样，首次打开页面要下载 HTML、脚本、样式与字体。',
  },
  {
    title: '首次使用 AI 工具时下载模型',
    desc: '「图片去背景」「图片去水印」需要在你的设备上运行 AI 模型，首次使用时下载一次（去背景约几十 MB），之后缓存在浏览器本地，不会再重复下载。模型文件本身只是代码依赖，不包含你的任何内容。',
  },
  {
    title: '匿名访问统计',
    desc: '页面访问用 Cloudflare Web Analytics 统计：不写 Cookie，只记录页面路径、来源与大致地区，接触不到你处理的文件。',
  },
];

const FAQ = [
  {
    q: '文件真的不会上传吗？',
    a: '不会。所有工具的处理逻辑都在浏览器内执行：图片用 Canvas 与 WebAssembly，PDF 用 pdf-lib / pdf.js，AI 模型在你的设备上推理。没有把文件发往服务器的接口。',
  },
  {
    q: '断网还能用吗？',
    a: '页面加载后，图片处理、PDF 处理、二维码等工具断网也能正常使用。首次使用 AI 工具时需要联网下载一次模型，下载完成后同样可以离线使用。',
  },
  {
    q: '为什么页面里有个 cloudflareinsights 的请求？',
    a: '那是 Cloudflare Web Analytics 的匿名访问统计脚本，用来了解页面访问量；不写 Cookie，也不涉及你处理的文件。本站不加载任何第三方广告或跟踪脚本。',
  },
  {
    q: '我怎么确认代码里真的没有上传接口？',
    a: '本站代码开源，可以直接在 GitHub 仓库里查看源码，搜索 fetch / XMLHttpRequest 即可核对：只有模型与静态资源的下载请求。',
  },
];

export default function NoUploadPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: '首页', href: '/' },
    { name: TITLE, href: '/no-upload' },
  ]);

  return (
    <Box>
      {/* 刊头 */}
      <Box sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 4, md: 6 } }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'center' }}>
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              bgcolor: 'primary.main',
            }}
          />
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', fontFamily: 'var(--font-geist-mono)' }}
          >
            §00 · No Upload
          </Typography>
        </Stack>
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: 40, md: 72 },
            fontWeight: 500,
            lineHeight: 1.0,
            letterSpacing: '-0.035em',
            maxWidth: 920,
          }}
        >
          文件不离开
          <br />
          <Box
            component="span"
            sx={{ fontStyle: 'italic', fontWeight: 400, color: 'text.secondary' }}
          >
            你的设备。
          </Box>
        </Typography>
        <Typography
          variant="body1"
          sx={{
            mt: 3,
            maxWidth: 720,
            color: 'text.secondary',
            fontSize: 16,
            lineHeight: 1.75,
          }}
        >
          {SITE_NAME} 的每个工具都在你的浏览器里运行：文件从选中到导出，全程只经过你电脑的内存，不会发往任何服务器。
          与其让你相信一句话，不如给你三种当场就能验证的方法。
        </Typography>
      </Box>

      {/* §01 自己验证 */}
      <Box sx={{ pt: { xs: 4, md: 6 }, borderTop: 1, borderColor: 'divider' }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'baseline' }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontFamily: 'var(--font-geist-mono)' }}
          >
            §01
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 32 } }}>
            当场验证
          </Typography>
        </Stack>

        <Stack component="ol" spacing={0} sx={{ m: 0, p: 0, listStyle: 'none', maxWidth: 760 }}>
          {VERIFY_STEPS.map((s, i) => (
            <Box
              component="li"
              key={s.title}
              sx={{
                display: 'flex',
                gap: 2,
                py: 2,
                borderTop: i === 0 ? 0 : 1,
                borderColor: 'divider',
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'var(--font-geist-mono)',
                  color: 'primary.main',
                  pt: 0.25,
                  minWidth: 24,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </Typography>
              <Box>
                <Typography variant="subtitle1" sx={{ fontSize: 16, fontWeight: 600, mb: 0.5 }}>
                  {s.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.7 }}
                >
                  {s.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>

        <Typography variant="body2" sx={{ mt: 3, color: 'text.secondary', fontSize: 15, lineHeight: 1.7 }}>
          想看源码也可以：
          <MuiLink
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ fontWeight: 500 }}
          >
            github.com/noconfuse/toolkitPage ↗
          </MuiLink>
        </Typography>
      </Box>

      {/* §02 原理 */}
      <Box sx={{ pt: { xs: 6, md: 8 }, borderTop: 1, borderColor: 'divider', mt: { xs: 6, md: 8 } }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'baseline' }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontFamily: 'var(--font-geist-mono)' }}
          >
            §02
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 32 } }}>
            为什么能做到
          </Typography>
        </Stack>
        <Stack spacing={2.5} sx={{ maxWidth: 720, color: 'text.secondary', fontSize: 16, lineHeight: 1.75 }}>
          <Typography variant="body1">
            <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>图片处理</Box>{' '}
            用浏览器自带的 Canvas 与 WebAssembly 模块完成：合成、裁剪、缩放、压缩、加水印、格式转换都不出浏览器。
          </Typography>
          <Typography variant="body1">
            <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>PDF 处理</Box>{' '}
            用 pdf-lib 与 pdf.js 在浏览器内解析、合成、渲染，合并、拆分、贴图、转图片都不经过服务器。
          </Typography>
          <Typography variant="body1">
            <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>AI 能力</Box>{' '}
            「图片去背景」「图片去水印」的模型在你的设备上推理（ONNX / WebAssembly），不是调用云端 API。
          </Typography>
          <Typography variant="body1">
            <Box component="span" sx={{ color: 'text.primary', fontWeight: 500 }}>离线可用</Box>{' '}
            站点带 Service Worker 缓存，页面加载后可离线使用（AI 工具首次需联网下载模型）。
          </Typography>
        </Stack>
      </Box>

      {/* §03 诚实清单 */}
      <Box sx={{ pt: { xs: 6, md: 8 }, borderTop: 1, borderColor: 'divider', mt: { xs: 6, md: 8 } }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'baseline' }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontFamily: 'var(--font-geist-mono)' }}
          >
            §03
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 32 } }}>
            会联网的只有这些
          </Typography>
        </Stack>
        <Typography variant="body1" sx={{ maxWidth: 720, color: 'text.secondary', fontSize: 16, lineHeight: 1.75, mb: 4 }}>
          「零上传」指的是你的文件内容不会被发送。下面这些请求仍然会发生，如实列出。
        </Typography>

        <Stack divider={<Box sx={{ borderTop: 1, borderColor: 'divider' }} />} sx={{ maxWidth: 760 }}>
          {NETWORK_CASES.map((c) => (
            <Box key={c.title} sx={{ py: 2.5 }}>
              <Typography variant="subtitle1" sx={{ fontSize: 16, fontWeight: 600, mb: 0.75 }}>
                {c.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.7 }}
              >
                {c.desc}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      {/* §04 常见问题 */}
      <Box sx={{ pt: { xs: 6, md: 8 }, borderTop: 1, borderColor: 'divider', mt: { xs: 6, md: 8 } }}>
        <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: 'baseline' }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontFamily: 'var(--font-geist-mono)' }}
          >
            §04
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 32 } }}>
            常见问题
          </Typography>
        </Stack>
        <Stack
          spacing={2.5}
          sx={{ maxWidth: 760 }}
          divider={<Box sx={{ borderTop: 1, borderColor: 'divider' }} />}
        >
          {FAQ.map((f) => (
            <Box key={f.q} sx={{ pt: f === FAQ[0] ? 0 : 2.5 }}>
              <Typography component="h3" variant="subtitle1" sx={{ fontSize: 16, fontWeight: 600, mb: 0.75 }}>
                {f.q}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.7 }}
              >
                {f.a}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      {/* 返回工具 */}
      <Box
        sx={{
          mt: { xs: 8, md: 10 },
          pt: 4,
          pb: { xs: 2, md: 4 },
          borderTop: 1,
          borderColor: 'divider',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
        }}
      >
        <MuiLink component={NextLink} href="/tools" underline="hover" sx={{ fontWeight: 500 }}>
          浏览全部工具 →
        </MuiLink>
        <MuiLink component={NextLink} href="/about" underline="hover" sx={{ color: 'text.secondary' }}>
          关于本站
        </MuiLink>
      </Box>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }}
      />
    </Box>
  );
}
