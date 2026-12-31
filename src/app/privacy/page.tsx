import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import { SITE_URL } from '@/lib/site-config';
import { breadcrumbJsonLd } from '@/lib/json-ld';
import LegalDoc, { type LegalBlock } from '@/components/legal/LegalDoc';

const TITLE = '隐私政策';
const DESCRIPTION =
  '本站不设账号、不接收你处理的文件；页面访问统计（Google Analytics）、服务器日志、本机缓存与第三方服务的完整清单，以及你可以做的选择。';
const UPDATED = '2026-12-31';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/privacy`, type: 'website' },
};

const BLOCKS: LegalBlock[] = [
  {
    heading: '一句话',
    paras: [
      '本站没有账号系统，也不接收你选择的文件。图片、PDF、签名等都在你的浏览器里处理，文件内容不会上传，也不会被保存。站点会发生的网络请求只有三类：加载页面静态资源、首次使用 AI 工具时下载模型、页面访问统计。',
    ],
  },
  {
    heading: '你在工具里处理的文件',
    paras: ['你放进工具的文件只存在于当前标签页的内存里，关闭或刷新页面即消失：'],
    list: [
      '浏览器内的计算（压缩、转换、裁剪、加水印、PDF 贴图、合并拆分、二维码、生成签名）完全不产生网络请求。',
      '「图片去水印」「图片去背景」需要 AI 模型：首次使用时从本站（或本站配置的对象存储/CDN）下载模型文件到你的设备，方向是下载，不会把你的图片发出去；之后模型缓存在浏览器本地（IndexedDB）。',
      '电子签名的「手机签名」：手机先联网打开本站 /sign 页面，签字后笔迹被编码进手机屏幕上的二维码，由电脑摄像头识别带回，不经过任何服务器。摄像头画面只在本机内存里逐帧识别。',
    ],
  },
  {
    heading: '访问统计（Google Analytics）',
    paras: [
      '本站接入 Google Analytics 4（Google LLC）统计页面访问量，用于判断哪些工具值得继续投入。',
      '它记录的是页面层面的信息：访问的页面路径、来源链接、浏览器与设备类型、大致地理位置（由 IP 推断）、以及 _ga 类 Cookie 生成的随机标识。它接触不到你放进工具的文件、签名笔迹或摄像头画面。',
      'Google 对这些数据的处理见其隐私政策（policies.google.com/privacy）。你可以安装广告/统计拦截扩展，或在浏览器里拒绝 Cookie，都不影响本站任何工具的使用。',
    ],
  },
  {
    heading: '服务器日志',
    paras: [
      '本站托管在 Cloudflare，和其他网站一样，Cloudflare 会记录访问请求（IP、时间、User-Agent、请求路径）用于安全防护和防滥用。本站不导出、不分析这些日志，也不会用它们识别个人。',
    ],
  },
  {
    heading: '存在你设备上的内容',
    list: [
      'Service Worker 离线缓存：保存页面静态资源，便于断网或网络不稳时继续使用。',
      'IndexedDB（库名 toolkit-inpaint）：缓存去水印模型文件，避免每次重新下载；去背景的模型分块由浏览器缓存（IndexedDB / HTTP 缓存）保存。',
      '本站不把任何用户文件或签名写入本地存储，刷新页面即清空；本站代码不写自己的 Cookie（_ga 等来自 Google Analytics）。',
    ],
  },
  {
    heading: '第三方服务清单',
    list: [
      'Google Analytics：页面访问统计（上文第 3 节）。',
      'Cloudflare：站点托管、CDN 与请求日志。',
      '对象存储 / CDN（若在部署中配置）：托管 AI 模型文件，只提供下载。',
      '本站不出售、不共享你的数据，也没有可用于出售的个人数据。若未来接入广告（例如 Google AdSense），广告商可能使用 Cookie 投放广告，届时会在本页更新并明确标注。',
    ],
  },
  {
    heading: '你的选择',
    list: [
      '清除 HTML5 存储与站点数据，可在浏览器站点设置里一键完成（会同时清掉离线缓存和模型缓存，下次重新下载）。',
      '拦截统计脚本或关闭 JavaScript 中的第三方请求，不影响工具本身。',
      '本站没有账号，因此没有需要申请删除的个人档案；如对数据有任何疑问，可通过 GitHub Issues 联系（github.com/noconfuse/toolkitPage/issues）。',
      '本站不面向 13 岁以下儿童，也不主动收集其信息。',
    ],
  },
  {
    heading: '政策变更',
    paras: ['本政策如有变更，会在本页公布并更新顶部的「最后更新」日期。'],
  },
];

export default function PrivacyPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: '首页', href: '/' },
    { name: TITLE, href: '/privacy' },
  ]);
  return (
    <Box>
      <LegalDoc overline="§00 · Privacy" title={TITLE} summary={DESCRIPTION} updated={UPDATED} blocks={BLOCKS} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </Box>
  );
}
