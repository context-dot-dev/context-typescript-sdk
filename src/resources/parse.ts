// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { buildHeaders } from '../internal/headers';
import type { Uploadable } from '../core/uploads';

export class Parse extends APIResource {
  /**
   * Convert a file to Markdown. Handles PDF, Word, Excel, PowerPoint, HTML, XML, CSV, JSON, YAML, source code, subtitles, images, and WARC archives. Send the raw bytes as the request body; set `ocr=true` to read scanned pages and images.
   *
   * @param {ParseHandleParams} [params] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ParseHandleResponse>} File converted to Markdown.
   *
   * @example
   * ```ts
   * const parse = await client.parse.handle(new File(['string'], 'string'), {
   *   includeLinks: true,
   *   includeImages: false,
   *   shortenBase64Images: true,
   *   useMainContentOnly: false,
   *   ocr: false,
   *   forceOcr: false,
   *   describeFigures: false,
   *   includeNumberedPages: false,
   *   zdr: 'disabled',
   * });
   * ```
   */
  handle(
    body: string | ArrayBuffer | ArrayBufferView | Blob | DataView | Uploadable,
    params: ParseHandleParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ParseHandleResponse> {
    const {
      extension,
      includeLinks,
      includeImages,
      shortenBase64Images,
      useMainContentOnly,
      ocr,
      forceOcr,
      describeFigures,
      includeNumberedPages,
      pdf,
      client,
      zdr,
      tags,
    } = params ?? {};
    return this._client.post('/parse', {
      body,
      query: {
        extension,
        includeLinks,
        includeImages,
        shortenBase64Images,
        useMainContentOnly,
        ocr,
        forceOcr,
        describeFigures,
        includeNumberedPages,
        pdf,
        client,
        zdr,
        tags,
      },
      ...options,
      headers: buildHeaders([{ 'Content-Type': 'application/octet-stream' }, options?.headers]),
    });
  }
}

export interface ParseHandleParams {
  /**
   * File type hint, such as `pdf`, `docx`, `xlsx`, `pptx`, `html`, `json`, `csv`, `md`, `py`, `rtf`, `jpg`, `png`, `txt`, `warc`, or `warc.gz`. Use it when the `Content-Type` header is missing or generic.
   */
  extension?:
    | 'warc'
    | 'warc.gz'
    | 'txt'
    | 'text'
    | 'md'
    | 'markdown'
    | 'html'
    | 'htm'
    | 'xhtml'
    | 'xml'
    | 'rss'
    | 'atom'
    | 'csv'
    | 'tsv'
    | 'yaml'
    | 'yml'
    | 'py'
    | 'java'
    | 'js'
    | 'jsx'
    | 'mjs'
    | 'cjs'
    | 'json'
    | 'jsonl'
    | 'ndjson'
    | 'php'
    | 'sh'
    | 'bash'
    | 'zsh'
    | 'fish'
    | 'rb'
    | 'ts'
    | 'tsx'
    | 'rtf'
    | 'srt'
    | 'css'
    | 'scss'
    | 'less'
    | 'styl'
    | 'sass'
    | 'svg'
    | 'pdf'
    | 'docx'
    | 'doc'
    | 'xlsx'
    | 'xlsm'
    | 'xlsb'
    | 'xltx'
    | 'xltm'
    | 'xls'
    | 'pptx'
    | 'pptm'
    | 'ppsx'
    | 'ppsm'
    | 'potx'
    | 'potm'
    | 'ppt'
    | 'pps'
    | 'pot'
    | 'jpg'
    | 'jpeg'
    | 'jpe'
    | 'png'
    | 'gif'
    | 'bmp'
    | 'tiff'
    | 'tif'
    | 'webp'
    | 'ppm'
    | 'pbm'
    | 'pgm'
    | 'pnm';
  /**
   * Keep link URLs in the Markdown.
   * @default true
   */
  includeLinks?: boolean;
  /**
   * Include image references in the Markdown.
   * @default false
   */
  includeImages?: boolean;
  /**
   * Shorten inline base64 image data.
   * @default true
   */
  shortenBase64Images?: boolean;
  /**
   * Keep only the main content, without navigation, headers, footers, or sidebars. Applies to HTML-like inputs.
   * @default false
   */
  useMainContentOnly?: boolean;
  /**
   * Read text from images and scanned PDF pages with OCR, within the `pdf` page range. Adds 1 credit per page read.
   * @default false
   */
  ocr?: boolean;
  /**
   * OCR every PDF page in the `pdf` page range, even pages with a readable text layer, and use the OCR text for each page it reads. Implies `ocr`. Adds 1 credit per page read.
   * @default false
   */
  forceOcr?: boolean;
  /**
   * Describe each chart, diagram, map or picture in a PDF in words, so figures are searchable. Each description follows the figure's caption as a `> **[Figure description]**` quote, and states only what the figure shows, never values read off it. Adds 1 credit per page with a described figure.
   * @default false
   */
  describeFigures?: boolean;
  /**
   * Start each PDF page in the Markdown with a `<!-- page N -->` line, where `N` is the original 1-based page number.
   * @default false
   */
  includeNumberedPages?: boolean;
  /**
   * PDF page range as a JSON object, such as `{"start": 2, "end": 5}`.
   */
  pdf?: ParseHandleParams.Pdf;
  /**
   * Client identifier for usage attribution.
   * @minLength 1
   * @maxLength 100
   */
  client?: string;
  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless your organization has ZDR.
   * @default disabled
   */
  zdr?: 'enabled' | 'disabled';
  /**
   * Comma-separated labels for this request, such as `production,team-alpha`. Filter usage and request logs by them.
   * @maxItems 20
   */
  tags?: Array<string>;
}

export namespace ParseHandleParams {
  export interface Pdf {
    /**
     * First page to parse, starting at 1.
     * @minimum 1
     */
    start?: number;
    /**
     * Last page to parse. Defaults to the last page. Must be at least `start`.
     * @minimum 1
     */
    end?: number;
  }
}

export interface ParseHandleResponse {
  /**
   * Always `true` for a successful parse.
   */
  success: true;
  /**
   * The file content as GitHub Flavored Markdown.
   */
  markdown: string;
  /**
   * File type the input was parsed as.
   */
  type:
    | 'warc'
    | 'html'
    | 'xml'
    | 'json'
    | 'jsonl'
    | 'text'
    | 'csv'
    | 'tsv'
    | 'markdown'
    | 'yaml'
    | 'python'
    | 'java'
    | 'javascript'
    | 'php'
    | 'shell'
    | 'ruby'
    | 'typescript'
    | 'rtf'
    | 'srt'
    | 'css'
    | 'scss'
    | 'less'
    | 'stylus'
    | 'sass'
    | 'svg'
    | 'pdf'
    | 'docx'
    | 'doc'
    | 'xlsx'
    | 'xls'
    | 'pptx'
    | 'ppt'
    | 'jpg'
    | 'png'
    | 'gif'
    | 'bmp'
    | 'tiff'
    | 'webp'
    | 'ppm'
    | 'pbm'
    | 'pgm'
    | 'pnm';
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: ParseHandleResponse.KeyMetadata;
}

export namespace ParseHandleResponse {
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;
    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;
  }
}
export declare namespace Parse {
  export { type ParseHandleResponse as ParseHandleResponse, type ParseHandleParams as ParseHandleParams };
}
