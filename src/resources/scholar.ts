// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';

export class Scholar extends APIResource {
  /**
   * Search the full text of papers from arXiv and Europe PMC by topic or question. Each result includes the matching passage and a direct link to the full text. Page through up to 250 matches, ranked by relevance or newest first.
   *
   * @param {ScholarSearchParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ScholarSearchResponse>} A page of papers.
   *
   * @example
   * ```ts
   * const scholar = await client.scholar.search({ query: 'CRISPR off-target effects in human cells' });
   * ```
   */
  search(body: ScholarSearchParams, options?: RequestOptions): APIPromise<ScholarSearchResponse> {
    return this._client.post('/scholar/search', { body, ...options });
  }
}

export interface ScholarSearchParams {
  /**
   * Topic or question to search for. Append one `arxiv:`, `pmcid:`, `pmid:`, or `doi:` ID to search within that paper, such as `protein folding pmid:34265844`, or send the ID on its own.
   * @minLength 2
   * @maxLength 1000
   */
  query: string;
  /**
   * Filter by publication date.
   */
  filterBy?: ScholarSearchParams.FilterBy;
  /**
   * `relevance` puts the closest matches first; `date_desc` puts the newest papers first, with undated papers last. Both orders apply to the top 250 matches.
   * @default relevance
   */
  sort?: 'relevance' | 'date_desc';
  /**
   * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Maximum number of papers to return per page.
   * @default 10
   * @minimum 1
   * @maximum 250
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   * @maxLength 300
   */
  cursor?: string | null;
}

export namespace ScholarSearchParams {
  export interface FilterBy {
    /**
     * Publication date range. Undated papers are excluded.
     */
    date?: FilterBy.Date;
  }

  export namespace FilterBy {
    export interface Date {
      /**
       * Inclusive start date, in Unix milliseconds.
       */
      from?: number;
      /**
       * Inclusive end date, in Unix milliseconds.
       */
      to?: number;
    }
  }
}

export interface ScholarSearchResponse {
  /**
   * Papers on this page, in the requested order.
   */
  data: Array<ScholarSearchResponse.Data>;
  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor: string | null;
  /**
   * Summary of this page.
   */
  meta: ScholarSearchResponse.Meta;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: ScholarSearchResponse.KeyMetadata;
}

export namespace ScholarSearchResponse {
  export interface Data {
    /**
     * Unique ID of the paper.
     */
    id: string;
    /**
     * URL of the paper's landing page.
     * @format uri
     */
    url: string;
    /**
     * Title of the paper.
     */
    title: string;
    /**
     * Passage that matches the query, or the opening passage when the query is only a paper ID.
     */
    snippet: string;
    /**
     * When the paper was published. `null` when unknown.
     * @format date-time
     */
    published_at: string | null;
    /**
     * Direct URL of the full text.
     * @format uri
     */
    full_text_url: string;
    /**
     * Format of the full text at `full_text_url`. `jats` is JATS XML.
     */
    full_text_format: 'pdf' | 'html' | 'jats';
  }

  export interface Meta {
    /**
     * Number of papers on this page.
     * @minimum 0
     */
    count: number;
  }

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
export declare namespace Scholar {
  export {
    type ScholarSearchResponse as ScholarSearchResponse,
    type ScholarSearchParams as ScholarSearchParams,
  };
}
