import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import { SITE_URL } from '@/lib/site-config';
import { breadcrumbJsonLd } from '@/lib/json-ld';
import LegalDoc, { type LegalBlock } from '@/components/legal/LegalDoc';

const TITLE = '使用条款';
const DESCRIPTION =
  'Zelk 是免费、无账号的在线工具集合。这里写清服务的边界、哪些用途不被允许、处理结果的责任划分，以及代码与内容的许可。';
const UPDATED = '2026-12-31';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/terms`, type: 'website' },
};

const BLOCKS: LegalBlock[] = [
  {
    heading: '服务是什么',
    paras: [
      'Zelk（本站）是一组免费、无需注册的浏览器端工具：图片、PDF、二维码与电子签名相关处理都在你的浏览器内完成，本站不提供账号、云端存储或文件托管。',
      '服务按「现状」提供：不承诺不中断、无错误，也不承诺某个工具一直保留或功能不变。工具当前的能力边界会在各自页面写清楚。',
    ],
  },
  {
    heading: '你必须有权处理这些文件',
    paras: ['你只能对你自己拥有权利、或已获得权利人授权的文件使用本站工具。以下用途明确禁止：'],
    list: [
      '去除他人享有著作权的图片、视频画面上的版权水印后传播、商用或冒充原创（「图片去水印」仅用于修复你自己的素材，或法律允许的情形）。',
      '伪造他人签名、公章、印章或公文用于冒充、欺诈或误导（电子签名与 PDF 贴图只是电子化的书写与排版工具）。',
      '处理含有他人隐私、商业秘密的未授权文件，或任何违法内容。',
      '违反上述约定由使用者自行承担全部责任；本站不参与也不审核你的具体使用场景。',
    ],
  },
  {
    heading: '处理结果与免责',
    list: [
      '压缩、转换、去水印、去背景、贴图等操作可能改变或损失原始信息，AI 重建出来的内容是对遮挡区域的推测而不是原始像素。重要文件请保留原件，并在交付或签署前自行核对结果。',
      '电子签名生成的是签名图片，不等同于《电子签名法》意义上的可靠电子签名，也不构成任何法律意见；合同是否认可该签署方式，请以签署双方的约定为准。',
      '在法律允许的范围内，对于因使用或无法使用本站造成的直接、间接损失，本站不承担责任。',
    ],
  },
  {
    heading: '广告与第三方链接',
    paras: [
      '本站目前不展示第三方广告。若未来通过广告（如 Google AdSense）或联盟链接变现，会明确标注并更新本条款与隐私政策；第三方页面与广告的内容由提供方负责，本站不为其背书。本站不接受任何要求改变工具结果或推荐顺序的付费合作。',
    ],
  },
  {
    heading: '代码、内容与你的文件',
    list: [
      '本站源码在 GitHub 以 MIT 许可开源（github.com/noconfuse/toolkitPage），可查看、复用与自部署。',
      '站内文字、界面设计与标识属于本站；界面中使用的第三方字体（Geist，SIL OFL 1.1）与第三方库（Next.js、React、MUI、pdf-lib、pdf.js、onnxruntime-web 等）按各自的许可使用。',
      '你放进工具的文件和导出的结果仍归你所有，本站不主张任何权利，也不接收这些文件。',
    ],
  },
  {
    heading: '反馈',
    paras: [
      '工具坏了、缺功能或者结果不对，欢迎在 GitHub Issues 提出（github.com/noconfuse/toolkitPage/issues）。反馈即表示你同意我们在排查问题时引用其中不含敏感信息的内容。',
    ],
  },
  {
    heading: '条款变更与适用',
    paras: [
      '本条款如有变更，会在本页公布并更新顶部日期；变更后继续使用本站视为接受更新后的条款。',
      '本条款的解释与适用以运营者所在地法律为准；产生争议时双方应先友好协商解决。',
    ],
  },
];

export default function TermsPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: '首页', href: '/' },
    { name: TITLE, href: '/terms' },
  ]);
  return (
    <Box>
      <LegalDoc overline="§00 · Terms" title={TITLE} summary={DESCRIPTION} updated={UPDATED} blocks={BLOCKS} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </Box>
  );
}
