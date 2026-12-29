import type { ResumeSchema } from './resume-schema.d.js'

// Keep the public declarations usable when Puppeteer is omitted.
type PaperSize =
  'letter' | 'legal' | 'tabloid' | 'ledger' | `a${0 | 1 | 2 | 3 | 4 | 5 | 6}`
export type PDFRenderOptions = {
  format?: PaperSize | Uppercase<PaperSize> | Capitalize<PaperSize>
  width?: string | number
  height?: string | number
  margin?: Partial<Record<'top' | 'bottom' | 'left' | 'right', string | number>>
  scale?: number
  displayHeaderFooter?: boolean
  headerTemplate?: string
  footerTemplate?: string
  printBackground?: boolean
  landscape?: boolean
  pageRanges?: string
  preferCSSPageSize?: boolean
  path?: string
  omitBackground?: boolean
  tagged?: boolean
  outline?: boolean
  timeout?: number
  waitForFonts?: boolean
}

export type Resume = ResumeSchema & {
  meta?: {
    pdfRenderOptions?: PDFRenderOptions
    singlePage?: boolean
    multiPage?: boolean
  }
}

export type Theme<T = string> = {
  render: (resume: Resume) => T | Promise<T>
  pdfRenderOptions?: PDFRenderOptions
}
