import * as React from 'react';
import ImageIcon from '@mui/icons-material/ImageOutlined';
import SwapHorizIcon from '@mui/icons-material/SwapHorizOutlined';
import QrCode2Icon from '@mui/icons-material/QrCode2Outlined';
import CropIcon from '@mui/icons-material/CropOutlined';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdfOutlined';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHighOutlined';
import ContentCopyIcon from '@mui/icons-material/ContentCopyOutlined';
import GestureIcon from '@mui/icons-material/GestureOutlined';

export type ToolId = string;

export type ToolCategory = {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  description: string;
};

export type Tool = {
  id: ToolId;
  categoryId: string;
  title: string;
  shortTitle: string;
  href: string;
  description: string;
  longDescription: string;
  icon: React.ReactNode;
  available: boolean;
  keywords: string[];
  faq?: { q: string; a: string }[];
  /**
   * 图片工作流 IO 能力声明：
   * - input: 'single' 单图输入（工作流中进入逐张模式）/ 'multi' 批量输入 / 'text' 文本生成（不能承接工作流）
   * - output: 'single' 产出一张 / 'multi' 产出一组
   * 无该字段的工具不参与图片工作流串流。
   */
  flow?: { input: 'single' | 'multi' | 'text'; output: 'single' | 'multi' };
};

export const CATEGORIES: ReadonlyArray<ToolCategory> = [
  {
    id: 'image',
    label: '图片工具',
    href: '/tools/image',
    icon: <ImageIcon />,
    description: '图片叠加、压缩、转换等浏览器端处理工具。',
  },
  {
    id: 'document',
    label: '文档工具',
    href: '/tools/document',
    icon: <PictureAsPdfIcon />,
    description: 'PDF 处理、文档转换、文本提取等。',
  },
  {
    id: 'qrcode',
    label: '二维码工具',
    href: '/tools/qrcode',
    icon: <QrCode2Icon />,
    description: '二维码生成、美化与定制等。',
  },
];

export const TOOLS: ReadonlyArray<Tool> = [
  {
    id: 'image-combine',
    categoryId: 'image',
    title: '图片合成器',
    shortTitle: '图片合成',
    href: '/tools/image/combine',
    flow: { input: 'multi', output: 'single' },
    description: '把多张图按不同效果合成一张。',
    longDescription:
      '在线图片合成工具，提供 11 种合成效果（默认叠加、加亮、剪贴蒙版、橡皮擦等），每一项都附带使用场景说明。可自定义画布尺寸，合成后一键下载 PNG。',
    icon: <ImageIcon />,
    available: true,
    keywords: [
      '图片合成',
      '图片叠加',
      '图片融合',
      'Canvas 混合',
      'globalCompositeOperation',
      '图片蒙版',
      '抠图',
    ],
    faq: [
      {
        q: '什么是图片合成？',
        a: '把一张图按某种视觉效果覆盖到另一张图上，例如做 LOGO 贴图、光效、抠图、剪贴蒙版等。',
      },
      {
        q: '图片会上传到服务器吗？',
        a: '不会，所有操作都在你的浏览器内完成，文件不会离开你的设备。',
      },
      {
        q: '支持哪些图片格式？',
        a: '支持 PNG、JPEG、WebP 等浏览器可解码的格式，输出统一为 PNG。',
      },
    ],
  },
  {
    id: 'pdf-stamp',
    categoryId: 'document',
    title: 'PDF 贴图',
    shortTitle: 'PDF 贴图',
    href: '/tools/document/pdf-stamp',
    description: '在 PDF 任意页面插入图片，可自由调整位置和大小后导出。',
    longDescription:
      '在线 PDF 贴图工具：上传 PDF 和图片，翻到要贴图的那一页叠加图片（同页支持多个图层），拖动、缩放、旋转就位，可调不透明度和上下顺序，导出新的 PDF，其余页面保持不变。所有处理在浏览器内完成。',
    icon: <PictureAsPdfIcon />,
    available: true,
    keywords: [
      'PDF 贴图',
      'PDF 插图',
      'PDF 加图片',
      'PDF 加水印',
      'PDF 签名',
      'PDF 印章',
    ],
    faq: [
      {
        q: 'PDF 处理会上传到服务器吗？',
        a: '不会。解析用 pdf.js、写入用 pdf-lib，都在浏览器内完成。',
      },
      {
        q: '能给多页都贴图吗？',
        a: '一次只导出当前页，翻页会清空未导出的图层。贴好第 1 页导出，把导出的 PDF 重新上传，再贴下一页。',
      },
      {
        q: '支持哪些图片格式？',
        a: 'PNG、JPEG 直接嵌入，WebP、GIF 加入时自动转 PNG；透明图请用 PNG。',
      },
      {
        q: '能改 PDF 文字或删页吗？',
        a: '不能，只叠加图片。删页、合并用「PDF 合并拆分」，互转用「图片 ↔ PDF」。',
      },
    ],
  },
  {
    id: 'image-compress',
    categoryId: 'image',
    title: '图片压缩',
    shortTitle: '图片压缩',
    href: '/tools/image/compress',
    flow: { input: 'multi', output: 'multi' },
    description: '压缩 PNG / JPEG / WebP，保留原始格式与尺寸，自动选择最优压缩方式。',
    longDescription:
      '在线图片压缩工具：批量上传 PNG / JPEG / WebP 图片，保留原格式与原尺寸重新编码。自动选择最优压缩方式。',
    icon: <ImageIcon />,
    available: true,
    keywords: [
      '图片压缩',
      '压缩图片',
      'PNG压缩',
      'JPG压缩',
      'WebP压缩',
      '本地压缩',
      '减少体积',
      'tinypng',
    ],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会，所有压缩都在你的浏览器内通过 canvas + toBlob 完成。',
      },
      {
        q: '保留原始格式吗？',
        a: '是的，PNG 输入仍输出 PNG，JPEG 输出 JPEG，WebP 输出 WebP，不会偷偷转格式。',
      },
      {
        q: '为什么压缩后体积没明显变小？',
        a: '压缩效果因图而异：已优化的图标 / 截图类图片本身空间有限，减少不明显；照片类图片通常能显著减小体积。',
      },
      {
        q: '压缩等级怎么选？',
        a: '标准（默认）适合大多数图；更小用更强量化（PNG 128 色、JPG 60、WebP 0.60）；画质优先走 PNG 无损优化和更高 JPG / WebP 质量。切换等级会自动重压。',
      },
    ],
  },
  {
    id: 'image-dedupe',
    categoryId: 'image',
    title: '图片去重',
    shortTitle: '图片去重',
    href: '/tools/image/dedupe',
    flow: { input: 'multi', output: 'multi' },
    description: '拖入图片目录，基于 MD5 与感知哈希找出重复图片，去重后打包 ZIP 下载。',
    longDescription:
      '在线图片去重工具：拖入一个图片目录或选择多个图片文件，系统基于 MD5（精确重复）与感知哈希 dHash（近似重复）自动判定目录内是否存在重复图片。可逐组确认保留哪张，最后把去重后的目录打包为 ZIP 下载，保留原目录结构。全部在浏览器内完成。',
    icon: <ContentCopyIcon />,
    available: true,
    keywords: [
      '图片去重',
      '重复图片',
      '图片查重',
      '去重工具',
      'MD5去重',
      '感知哈希',
      '相似图片',
      '批量去重',
      '图片整理',
    ],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会，MD5 与感知哈希都在你的浏览器内计算，文件不会离开你的设备。',
      },
      {
        q: '精确和近似去重有什么区别？',
        a: '精确按文件 MD5 判定字节完全一致的重复（同一张图的不同副本）；近似按感知哈希判定内容相近的重复（同一张图的不同压缩、缩放或格式版本）。',
      },
      {
        q: '下载的去重目录会保留原结构吗？',
        a: '会。拖入文件夹时保留原目录结构，去重后打包为 ZIP 下载；多选文件时按文件名平铺。',
      },
    ],
  },
  {
    id: 'image-crop',
    categoryId: 'image',
    title: '图片裁剪',
    shortTitle: '裁剪',
    href: '/tools/image/crop',
    flow: { input: 'single', output: 'single' },
    description: '自由裁剪图片，支持 1:1、4:3、16:9 等比例预设。',
    longDescription:
      '在线图片裁剪工具：拖拽或调整四角即可裁剪，支持自由比例与 1:1、4:3、3:4、16:9、9:16 等常用比例预设，实时显示裁剪尺寸。保持原始格式与原分辨率（仅裁剪区域）。',
    icon: <CropIcon />,
    available: true,
    keywords: [
      '图片裁剪',
      '裁剪图片',
      '图片裁切',
      '裁剪工具',
      '1:1裁剪',
      '16:9裁剪',
      '比例裁剪',
      '裁图',
      '本地裁剪',
    ],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会，裁剪完全在浏览器内通过 Canvas 完成，文件不会离开你的设备。',
      },
      {
        q: '裁剪会压缩图片吗？',
        a: '不会。裁剪只保留选区内的像素，分辨率按选区原样输出，不会额外缩小或压缩。',
      },
      {
        q: '会改变图片格式吗？',
        a: '保持原格式：PNG 输出 PNG，JPG 输出 JPG，WebP 输出 WebP。',
      },
    ],
  },
  {
    id: 'image-resize',
    categoryId: 'image',
    title: '图片调整大小',
    shortTitle: '调整大小',
    href: '/tools/image/resize',
    flow: { input: 'multi', output: 'multi' },
    description: '批量调整图片尺寸，支持百分比、按宽、按高或指定宽高，保持原格式。',
    longDescription:
      '在线图片调整大小工具：批量上传 PNG / JPG / WebP 图片，按百分比、目标宽度、目标高度或指定宽高调整尺寸。百分比、按宽、按高保持宽高比，调整即时生效，保持原格式。',
    icon: <CropIcon />,
    available: true,
    keywords: [
      '图片调整大小',
      '图片缩放',
      '修改图片尺寸',
      '图片尺寸',
      '图片宽高',
      '图片放大',
      '图片缩小',
      '图片改大小',
      '批量缩放',
    ],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会，所有缩放都在你的浏览器内使用 Canvas 完成，文件不会离开你的设备。',
      },
      {
        q: '会改变图片格式吗？',
        a: '保持原格式：PNG 输出 PNG，JPG 输出 JPG，WebP 输出 WebP。',
      },
      {
        q: '放大图片会变模糊吗？',
        a: '放大时使用浏览器高质采样（imageSmoothingQuality: high）重新采样，比普通拉伸更平滑，但超出原始分辨率的细节无法凭空生成，建议尽量在原始分辨率范围内使用。',
      },
      {
        q: '宽高模式会变形吗？',
        a: '「宽高」按你填写的宽高直接拉伸，比例与原图不一致时画面会变形；想保持比例请用百分比、按宽或按高。',
      },
    ],
  },
  {
    id: 'image-convert',
    categoryId: 'image',
    title: '图片格式转换',
    shortTitle: '格式转换',
    href: '/tools/image/convert',
    flow: { input: 'multi', output: 'multi' },
    description: '批量转换 PNG / JPG / WebP 格式，保持原尺寸。',
    longDescription:
      '在线图片格式转换工具：批量上传 PNG / JPG / WebP 图片，一键转换为目标格式，保持原尺寸。PNG 转 JPG 时自动填充白色背景。',
    icon: <SwapHorizIcon />,
    available: true,
    keywords: [
      '图片格式转换',
      'PNG转JPG',
      'JPG转PNG',
      'WebP转换',
      '图片转格式',
      '批量转换',
    ],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会，所有转换都在你的浏览器内完成，文件不会离开你的设备。',
      },
      {
        q: '转换会改变图片尺寸吗？',
        a: '不会，转换保持原始尺寸。',
      },
      {
        q: 'PNG 转 JPG 会怎样？',
        a: 'JPG 不支持透明通道，PNG 的透明区域会填充为白色背景。',
      },
    ],
  },
  {
    id: 'qrcode-generator',
    categoryId: 'qrcode',
    title: '二维码生成',
    shortTitle: '二维码',
    href: '/tools/qrcode/generator',
    flow: { input: 'text', output: 'single' },
    description: '输入文本或链接，实时生成二维码 PNG，可选纠错级别与尺寸。',
    longDescription:
      '在线二维码生成工具：输入文本或链接即可实时生成二维码，支持 4 档纠错级别与 3 种输出尺寸，一键下载 PNG。全部在浏览器内完成，内容不会上传。',
    icon: <QrCode2Icon />,
    available: true,
    keywords: ['二维码', '二维码生成', 'QRCode', '二维码生成器', '链接转二维码'],
    faq: [
      {
        q: '内容会上传到服务器吗？',
        a: '不会，二维码在浏览器本地生成，内容不会离开你的设备。',
      },
      {
        q: '纠错级别怎么选？',
        a: '级别越高越耐污损遮挡（如印在包装上），但可编码的内容容量越小；一般场景用默认 M 即可。',
      },
    ],
  },
  {
    id: 'pdf-image-convert',
    categoryId: 'document',
    title: '图片 ↔ PDF',
    shortTitle: '图片 PDF',
    href: '/tools/document/pdf-image-convert',
    description: '把多张图片合并成 PDF，或把 PDF 每页导出为 PNG / JPG。',
    longDescription:
      '在线图片与 PDF 互转工具：图片转 PDF 支持多图合并，可选页面尺寸与边距；PDF 转图片支持批量导出全部页面为 PNG / JPG，可自定义分辨率。所有处理在浏览器内完成。',
    icon: <PictureAsPdfIcon />,
    available: true,
    keywords: [
      '图片转PDF',
      'PDF转图片',
      '多图合并PDF',
      'PDF导出图片',
      '图片PDF互转',
      'PDF转PNG',
      'PDF转JPG',
    ],
    faq: [
      {
        q: '文件会上传到服务器吗？',
        a: '不会，所有操作都在浏览器内使用 pdfjs / pdf-lib / Canvas 完成，文件不会离开你的设备。',
      },
      {
        q: '转换速度怎样？',
        a: '图片转 PDF 几乎是即时的；PDF 转图片的耗时主要取决于 PDF 页数与所选分辨率。',
      },
    ],
  },
  {
    id: 'pdf-merge',
    categoryId: 'document',
    title: 'PDF 合并拆分',
    shortTitle: 'PDF 合并',
    href: '/tools/document/pdf-merge',
    description: '合并多个 PDF 为一个，或按页码范围将一个 PDF 拆分成多个 PDF。',
    longDescription:
      '在线 PDF 合并与拆分工具：合并模式把多个 PDF 按顺序合并为一个；拆分模式按你指定的页码范围（如 1-3, 5-8）将一个 PDF 拆成多个 PDF 并打包 ZIP 下载，支持多个区间与单个页码。',
    icon: <PictureAsPdfIcon />,
    available: true,
    keywords: ['PDF合并', 'PDF拆分', '合并PDF', '拆分PDF', 'PDF按页拆分', 'PDF区间拆分', 'PDF提取指定页', 'PDF拼接'],
    faq: [
      {
        q: 'PDF 会上传到服务器吗？',
        a: '不会，合并与拆分都在浏览器内使用 pdf-lib 完成，文件不会离开你的设备。',
      },
      {
        q: '合并顺序怎么定？',
        a: '按你添加文件的顺序合并，先添加的在前。',
      },
      {
        q: '拆分时怎么指定页码范围？',
        a: '输入如 1-3, 5-8 的格式，每个区间会拆成一个独立的 PDF；输入单个页码（如 3）只拆这一页；输入 1-N 可将整本合并为一个 PDF。',
      },
      {
        q: '支持加密的 PDF 吗？',
        a: '支持常见的 PDF 加密，打开时自动忽略密码。',
      },
    ],
  },
  {
    id: 'image-watermark',
    categoryId: 'image',
    title: '图片加水印',
    shortTitle: '加水印',
    href: '/tools/image/watermark',
    flow: { input: 'multi', output: 'multi' },
    description: '批量给图片加文字或图片水印，可调透明度、大小与位置。',
    longDescription:
      '在线图片加水印工具：批量上传图片，添加文字或图片水印，支持透明度、大小与位置设置，调整即时生效。保持原格式与原尺寸。',
    icon: <ImageIcon />,
    available: true,
    keywords: ['图片加水印', '水印', '文字水印', '图片水印', '批量水印', '版权水印'],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会，水印处理全部在浏览器内使用 Canvas 完成，文件不会离开你的设备。',
      },
      {
        q: '会改变原图吗？',
        a: '不会，输出保持原尺寸与格式，原文件保持不变。',
      },
    ],
  },
  {
    id: 'image-remove-watermark',
    categoryId: 'image',
    title: '图片去水印',
    shortTitle: '去水印',
    href: '/tools/image/remove-watermark',
    flow: { input: 'single', output: 'single' },
    description: '画笔涂抹水印区域，AI 自动重建被遮挡的像素。',
    longDescription:
      '在线图片去水印工具：上传图片后用画笔涂抹水印区域，AI 会根据周围内容重建被遮挡的部分。支持拖动分割线对比处理前后效果，也可继续涂抹补充修复，一键下载 PNG。',
    icon: <ImageIcon />,
    available: true,
    keywords: [
      '图片去水印',
      '去水印',
      '去水印工具',
      '去除水印',
      'AI去水印',
      '半透明水印去除',
      '文字水印去除',
      'logo水印去除',
    ],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会。模型下载到本地推理，图片只在浏览器内存里处理。',
      },
      {
        q: '能去除所有水印吗？',
        a: '不能。只适合半透明文字、角落 LOGO、日期戳等：模型重绘被涂区域，不恢复原始像素；大面积或压在复杂纹理上效果明显变差。',
      },
      {
        q: '为什么第一次使用要等？',
        a: '首次需下载约 27MB 修复模型并创建会话；之后模型缓存在 IndexedDB，断网也能用。',
      },
      {
        q: '大图处理很慢，怎么加快？',
        a: '推理是单线程 WASM，耗时与像素数成正比；先用「图片裁剪」只留水印区域，或缩小尺寸。',
      },
      {
        q: '去掉水印合法吗？',
        a: '只用于你拥有版权或已获授权的图片，如自己的素材或截图时间戳；去他人版权水印传播可能侵权，详见使用条款。',
      },
    ],
  },
  {
    id: 'image-signature',
    categoryId: 'image',
    title: '电子签名',
    shortTitle: '签名',
    href: '/tools/image/signature',
    flow: { input: 'text', output: 'single' },
    description: '手写或输入文字生成透明背景签名 PNG，支持手机扫码签名回传。',
    longDescription:
      '在线电子签名工具：手写或输入文字生成带透明背景的签名 PNG，导出前自动裁掉四周留白，可直接叠加到文档、图片或 PDF。支持电脑直接书写，也可以用手机扫二维码进入横屏签名页手写，签完电脑摄像头扫描自动回传。全程在浏览器内完成，内容不上传。',
    icon: <GestureIcon />,
    available: true,
    keywords: [
      '电子签名',
      '手写签名',
      '签名生成',
      '签名工具',
      '透明签名',
      '签名PNG',
      '签名图片',
      '在线签名',
      '签名图片生成器',
      '手机签名',
    ],
    faq: [
      {
        q: '签名会上传到服务器吗？',
        a: '不会。签名在浏览器内生成，摄像头画面只在本机内存识别；笔迹只编码在二维码里传递，不经过服务器（手机打开签名页需联网加载页面）。',
      },
      {
        q: '导出 PNG 会保留透明背景吗？',
        a: '会。导出透明 PNG 并自动裁掉四周留白，只留笔画本身。',
      },
      {
        q: '手机上写的签名怎么同步到电脑？',
        a: '电脑点「发起手机签名」出示二维码 → 手机扫码横屏书写 → 点「生成交接码」→ 电脑点「从手机接收」扫手机屏幕。只传手写笔迹，文字模式不行。',
      },
      {
        q: '签名能换颜色、撤销单笔吗？',
        a: '不能。笔迹固定深墨色，粗细细 / 中 / 粗三档，无单笔撤销，写错清空重写。',
      },
      {
        q: '支持哪些字体风格？',
        a: '原笔、草书、行楷、隶书、仿宋五种，最多 20 字；字体取自系统，缺字体会回退，导出前可在预览确认。',
      },
      {
        q: '生成的签名有法律效力吗？',
        a: '只生成签名图片，不等同《电子签名法》意义上的可靠电子签名；合同是否认可由签署双方约定。',
      },
    ],
  },
  {
    id: 'image-background-replace',
    categoryId: 'image',
    title: '图片去背景',
    shortTitle: '去背景',
    href: '/tools/image/background-replace',
    flow: { input: 'single', output: 'single' },
    description: 'AI 自动识别主体并生成透明背景 PNG，下载后可叠到任意背景图上。',
    longDescription:
      '在线图片去背景工具：上传图片后 AI 自动识别主体并生成带透明通道的 PNG 抠图。常见人像、商品、物体均可精准抠图，毛发和半透明边缘也是处理重点。下载 PNG 后可到「图片合成」工具叠加到任意背景图上。',
    icon: <AutoFixHighIcon />,
    available: true,
    keywords: [
      '图片去背景',
      '去背景',
      '抠图',
      'AI抠图',
      '背景移除',
      '透明背景',
      '图片背景',
      '主体识别',
    ],
    faq: [
      {
        q: '图片会上传到服务器吗？',
        a: '不会，所有处理都在浏览器内完成，文件不会离开你的设备。',
      },
      {
        q: '抠图后怎么换背景？',
        a: '下载带透明通道的 PNG 后，到「图片合成」工具把它叠加到任意背景图上即可，纯色、模糊、上传图片都可以。',
      },
      {
        q: '主体识别准确吗？',
        a: '对常见的商品、人像、物体效果都不错。毛发和半透明边缘也是处理重点。复杂背景或主体与背景颜色相近时可能需要手动调整。',
      },
      {
        q: '首次使用为什么慢？',
        a: '首次需要下载识别模型（约 40MB），下载完后会保留在本地，之后使用会秒开。',
      },
    ],
  },
];

export const TOOLS_BY_CATEGORY: ReadonlyArray<{
  category: ToolCategory;
  tools: ReadonlyArray<Tool>;
}> = CATEGORIES.map((category) => ({
  category,
  tools: TOOLS.filter((t) => t.categoryId === category.id),
}));

export function getToolByHref(href: string): Tool | undefined {
  return TOOLS.find((t) => t.href === href);
}

export function getCategoryByHref(href: string): ToolCategory | undefined {
  return CATEGORIES.find((c) => c.href === href);
}