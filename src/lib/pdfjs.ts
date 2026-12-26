// pdfjs 懒加载：PDF 解析器约 300 kB，只有真正打开 PDF 时才需要，
// 通过动态 import 从首屏 JS 里拆出去（PDF 相关三个工具页共用）。
import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist';

type PdfjsModule = typeof import('pdfjs-dist');

let pdfjsPromise: Promise<PdfjsModule> | null = null;

export function loadPdfjs(): Promise<PdfjsModule> {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist').then(
      (mod) => {
        // 使用本地 worker（与 PDF 贴图一致）
        mod.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
        return mod;
      },
      (err) => {
        // 失败后允许下次重试
        pdfjsPromise = null;
        throw err;
      },
    );
  }
  return pdfjsPromise;
}

export type { PDFDocumentProxy, PDFPageProxy };
