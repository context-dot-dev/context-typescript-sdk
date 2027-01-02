// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as BatchAPI from './batch';
import * as WebhooksAPI from './webhooks/webhooks';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Scrape up to 100,000 URLs or crawl a whole site in one request.
 */
export class Batch extends APIResource {
  /**
   * Track a batch as it runs: pages done, credits used, and download links when it
   * finishes. Results are kept for 180 days.
   *
   * @example
   * ```ts
   * const batch = await client.batch.retrieve('batch_9f2c8a');
   * ```
   */
  retrieve(batchID: string, options?: RequestOptions): APIPromise<BatchRetrieveResponse> {
    return this._client.get(path`/batch/${batchID}`, options);
  }

  /**
   * See every batch you've run, newest first. Filter by status or tag, or search by
   * ID, start URL, or domain.
   *
   * @example
   * ```ts
   * const batches = await client.batch.list();
   * ```
   */
  list(
    query: BatchListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BatchListResponse> {
    return this._client.get('/batch/list', { query, ...options });
  }

  /**
   * Permanently delete a finished batch and its results. Its webhook deliveries can
   * no longer be retried.
   *
   * @example
   * ```ts
   * const batch = await client.batch.delete('batch_9f2c8a');
   * ```
   */
  delete(batchID: string, options?: RequestOptions): APIPromise<BatchDeleteResponse> {
    return this._client.delete(path`/batch/${batchID}`, options);
  }

  /**
   * Stop a batch and get your unused credits back. Pages already in progress finish
   * first.
   *
   * @example
   * ```ts
   * const response = await client.batch.cancel('batch_9f2c8a');
   * ```
   */
  cancel(batchID: string, options?: RequestOptions): APIPromise<BatchCancelResponse> {
    return this._client.post(path`/batch/${batchID}/cancel`, options);
  }

  /**
   * Remove the organization default. Batches can still specify their own `storage`.
   * This leaves files in S3 and destinations for already prepared batches unchanged.
   * Requires `batches:write`.
   *
   * @example
   * ```ts
   * const response = await client.batch.clearStorage();
   * ```
   */
  clearStorage(options?: RequestOptions): APIPromise<BatchClearStorageResponse> {
    return this._client.delete('/batch/storage', options);
  }

  /**
   * Read a finished batch's results as JSON, page by page, in the same shape as
   * `POST /web/scrape`. Results are kept for 180 days.
   *
   * @example
   * ```ts
   * const response = await client.batch.getResults(
   *   'batch_9f2c8a',
   * );
   * ```
   */
  getResults(
    batchID: string,
    query: BatchGetResultsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BatchGetResultsResponse> {
    return this._client.get(path`/batch/${batchID}/results`, { query, ...options });
  }

  /**
   * Save or replace the S3 destination for batches in your organization. Context.dev
   * writes `.context-dev-write-check` under the prefix before saving. Batches
   * without an explicit `storage` use this default when prepared. Requires
   * `batches:write`.
   *
   * @example
   * ```ts
   * const response = await client.batch.setStorage({
   *   type: 's3',
   *   url: 's3://my-bucket/context-dev/',
   * });
   * ```
   */
  setStorage(body: BatchSetStorageParams, options?: RequestOptions): APIPromise<BatchSetStorageResponse> {
    return this._client.put('/batch/storage', { body, ...options });
  }

  /**
   * Scrape up to 100,000 URLs or crawl a whole site in one request, with every
   * Scrape Anything format. Get a webhook when it's done.
   *
   * Pass `storage` to send results to S3 for this batch only. It overrides the
   * organization default set with `PUT /batch/storage`. If S3 refuses the test
   * write, submission returns 400. Omit `storage` to use the default, if configured.
   *
   * Pass `webhook` to get notified, or track progress with `GET /batch/{batch_id}`.
   * URLs and credits are checked after the batch is accepted, so a batch that fails
   * those checks ends as `failed` with a `failure` code.
   *
   * @example
   * ```ts
   * const response = await client.batch.submit({
   *   input: {
   *     mode: 'scrape',
   *     data: {
   *       urls: [
   *         {
   *           url: 'https://example.com/products/anvil',
   *           itemId: 'sku-1',
   *           meta: { category: 'tools' },
   *         },
   *         {
   *           url: 'https://example.com/products/hammer',
   *           itemId: 'sku-2',
   *         },
   *       ],
   *       formats: { markdown: true, html: true },
   *       sharedParams: { mainContentOnly: true },
   *     },
   *   },
   * });
   * ```
   */
  submit(params: BatchSubmitParams, options?: RequestOptions): APIPromise<BatchSubmitResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/batch/submit', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }
}

/**
 * Amazon S3 destination for batch results. Allow the Context.dev delivery role to
 * use `s3:PutObject` on the prefix only when `aws:PrincipalTag/organization_id`
 * equals your Context.dev organization ID. Results remain available from
 * `GET /batch/{batch_id}/results` even if an upload fails.
 */
export interface Storage {
  /**
   * Destination service for batch result files.
   */
  type: 's3';

  /**
   * S3 bucket and optional prefix. Each gzipped NDJSON file is written under the
   * batch ID, for example
   * `s3://my-bucket/context-dev/batch_9f2c8a/part-0.ndjson.gz`.
   */
  url: string;
}

/**
 * Page failures sharing one error code.
 */
export interface PageErrorCount {
  /**
   * Error code for these failures.
   */
  code: string;

  /**
   * Number of pages that failed with this code.
   */
  count: number;
}

/**
 * Why the whole batch failed. Single page failures are counted in `page_errors`.
 */
export interface Failure {
  /**
   * Machine-readable failure code, such as `stalled` or `USAGE_EXCEEDED`.
   */
  code: string;

  /**
   * Human-readable explanation of the failure.
   */
  message: string;
}

/**
 * Crawl settings as submitted.
 */
export interface CrawlControls {
  /**
   * Matchers for the pages the crawl skipped. `null` when it skipped none.
   */
  exclude: Array<CrawlControls.CrawlRegexMatcher | CrawlControls.CrawlProductMatcher> | null;

  /**
   * Regex that excluded matching URLs from the crawl. `null` when the crawl set
   * none.
   */
  exclude_url_pattern: string | null;

  /**
   * Matchers for the links the crawl followed. `null` when it followed every link.
   */
  follow: Array<
    CrawlControls.CrawlRegexMatcher | CrawlControls.CrawlPaginationMatcher | CrawlControls.CrawlProductMatcher
  > | null;

  /**
   * Whether links to subdomains were followed. Always `false` for a sitemap crawl.
   */
  follow_subdomains: boolean;

  /**
   * Languages whose pages were followed. `null` when all languages were.
   */
  languages:
    | 'same_as_start_url'
    | Array<
        | 'am'
        | 'ar'
        | 'az'
        | 'be'
        | 'bg'
        | 'bn'
        | 'ca'
        | 'ceb'
        | 'cs'
        | 'cy'
        | 'da'
        | 'de'
        | 'el'
        | 'en'
        | 'es'
        | 'et'
        | 'eu'
        | 'fa'
        | 'fi'
        | 'fr'
        | 'gu'
        | 'ha'
        | 'haw'
        | 'he'
        | 'hi'
        | 'hr'
        | 'hu'
        | 'hy'
        | 'id'
        | 'is'
        | 'it'
        | 'ja'
        | 'ka'
        | 'kk'
        | 'kn'
        | 'ko'
        | 'ku'
        | 'ky'
        | 'lo'
        | 'lt'
        | 'lv'
        | 'mk'
        | 'ml'
        | 'mn'
        | 'mr'
        | 'ms'
        | 'ne'
        | 'nl'
        | 'no'
        | 'or'
        | 'pa'
        | 'pl'
        | 'ps'
        | 'pt'
        | 'ro'
        | 'ru'
        | 'sk'
        | 'sl'
        | 'so'
        | 'sq'
        | 'sr'
        | 'sv'
        | 'sw'
        | 'ta'
        | 'te'
        | 'th'
        | 'tl'
        | 'tr'
        | 'uk'
        | 'ur'
        | 'uz'
        | 'vi'
        | 'yo'
        | 'zh'
      >
    | null;

  /**
   * Maximum link depth. Always `0` for a sitemap crawl; `null` when a `start_url`
   * crawl set no limit.
   */
  max_depth: number | null;

  /**
   * Page limit submitted with the crawl (`maxUrls`). A sitemap crawl can reserve
   * fewer pages.
   */
  max_pages: number;

  /**
   * Matchers for the pages the crawl returned. `null` when it returned every fetched
   * page.
   */
  scrape: Array<CrawlControls.CrawlRegexMatcher | CrawlControls.CrawlProductMatcher> | null;

  /**
   * Where the crawl started.
   */
  source: CrawlControls.StartURL | CrawlControls.Sitemap;

  /**
   * Regex that URLs had to match to be crawled. `null` when the crawl set none.
   */
  url_pattern: string | null;
}

export namespace CrawlControls {
  /**
   * Pages whose URL matches a regex pattern.
   */
  export interface CrawlRegexMatcher {
    /**
     * Match pages by URL pattern.
     */
    kind: 'regex';

    /**
     * Regular expression matched against the page URL.
     */
    pattern: string;
  }

  /**
   * Product detail pages.
   */
  export interface CrawlProductMatcher {
    /**
     * Match product detail pages.
     */
    kind: 'product';
  }

  /**
   * Pages whose URL matches a regex pattern.
   */
  export interface CrawlRegexMatcher {
    /**
     * Match pages by URL pattern.
     */
    kind: 'regex';

    /**
     * Regular expression matched against the page URL.
     */
    pattern: string;
  }

  /**
   * More pages of a paginated list, such as page 2 of a catalog.
   */
  export interface CrawlPaginationMatcher {
    /**
     * Match the further pages of a paginated list.
     */
    kind: 'pagination';
  }

  /**
   * Product detail pages.
   */
  export interface CrawlProductMatcher {
    /**
     * Match product detail pages.
     */
    kind: 'product';
  }

  /**
   * Pages whose URL matches a regex pattern.
   */
  export interface CrawlRegexMatcher {
    /**
     * Match pages by URL pattern.
     */
    kind: 'regex';

    /**
     * Regular expression matched against the page URL.
     */
    pattern: string;
  }

  /**
   * Product detail pages.
   */
  export interface CrawlProductMatcher {
    /**
     * Match product detail pages.
     */
    kind: 'product';
  }

  /**
   * The crawl discovered pages by following links from one URL.
   */
  export interface StartURL {
    type: 'start_url';

    /**
     * Page the crawl started from.
     */
    url: string;
  }

  /**
   * The crawl scraped the pages listed in the domain's sitemap.
   */
  export interface Sitemap {
    /**
     * Domain whose sitemap supplied the pages.
     */
    domain: string;

    type: 'sitemap';
  }
}

/**
 * Page counts from your submission.
 */
export interface Intake {
  /**
   * URLs dropped because they point to the same page as another entry.
   */
  duplicates: number;

  /**
   * URLs rejected as invalid. `null` for a crawl.
   */
  invalid: number | null;

  /**
   * Pages accepted for scraping. `progress` counts toward this total.
   */
  reserved: number;

  /**
   * `true` when `reserved` is the crawl's page limit, `false` when it is an exact
   * URL count.
   */
  reserved_is_ceiling: boolean;

  /**
   * URLs in your list before validation and de-duplication. `null` for a crawl.
   */
  submitted: number | null;
}

export interface BatchRetrieveResponse {
  /**
   * Unique ID of the batch.
   */
  id: string;

  /**
   * Crawl settings as submitted.
   */
  crawl: CrawlControls | null;

  /**
   * Credits reserved, refunded, and charged for the batch.
   */
  credits: BatchRetrieveResponse.Credits;

  /**
   * Why the whole batch failed. Single page failures are counted in `page_errors`.
   */
  failure: Failure | null;

  /**
   * Formats requested for each page, as submitted in `input.data.formats`.
   */
  formats: BatchRetrieveResponse.Formats;

  /**
   * Page counts from your submission.
   */
  input: Intake;

  /**
   * URLs rejected from your list, up to the first 100.
   */
  invalid_urls: Array<BatchRetrieveResponse.InvalidURL>;

  /**
   * `scrape` for a URL list, `crawl` for a site crawl.
   */
  mode: 'scrape' | 'crawl';

  /**
   * Page failures grouped by error code, most common first. For the batch itself
   * failing, see `failure`.
   */
  page_errors: Array<PageErrorCount>;

  /**
   * Page counts so far. Check `status` to know when the batch is done.
   */
  progress: BatchRetrieveResponse.Progress;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Links to download the results. `null` until the batch finishes. Files are
   * deleted after 180 days.
   */
  results: BatchRetrieveResponse.Results | null;

  /**
   * `pending` is being validated or waiting for a slot, `queued` is ready to start,
   * and `running` is scraping. `completed`, `cancelled`, and `failed` are final.
   */
  status: 'pending' | 'queued' | 'running' | 'cancelling' | 'completed' | 'cancelled' | 'failed';

  /**
   * Tags set when the batch was submitted.
   */
  tags: Array<string>;

  /**
   * When the batch was created, started, and finished.
   */
  timing: BatchRetrieveResponse.Timing;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchRetrieveResponse.KeyMetadata;

  /**
   * Access policy IDs applied to every page.
   */
  policies?: Array<string>;

  /**
   * ID of the batch's final-status webhook delivery, for
   * `GET /webhooks/deliveries/{delivery_id}`. Omitted until a delivery exists.
   */
  webhook_delivery_id?: string;
}

export namespace BatchRetrieveResponse {
  /**
   * Credits reserved, refunded, and charged for the batch.
   */
  export interface Credits {
    /**
     * `reserved` minus `refunded` plus `ocr_charged`.
     */
    net: number;

    /**
     * Credits charged for OCR when the batch finishes.
     */
    ocr_charged: number;

    /**
     * Credits returned when the batch finishes, such as for failed or skipped pages.
     */
    refunded: number;

    /**
     * Credits reserved before scraping starts. `0` while `pending`.
     */
    reserved: number;
  }

  /**
   * Formats requested for each page, as submitted in `input.data.formats`.
   */
  export interface Formats {
    /**
     * Return the original file or response body, untouched.
     */
    bytes?: boolean;

    /**
     * Report whether the page changed since your last scrape. Always reads the live
     * page, so `maxAgeMs` is ignored. Not available with ZDR.
     */
    changes?: boolean;

    /**
     * Return Markdown excerpts relevant to `highlightsParams.query`.
     */
    highlights?: boolean;

    /**
     * Return the rendered HTML.
     */
    html?: boolean;

    /**
     * Return the images found on the page.
     */
    images?: boolean;

    /**
     * Return structured data that matches your own schema (`jsonParams.schema`).
     */
    json?: boolean;

    /**
     * Return clean Markdown of the page, or a video's transcript.
     */
    markdown?: boolean;

    /**
     * Return the API responses a page loads, such as the JSON behind prices, from URLs
     * matching `networkParams.urls`. Raise `sharedParams.waitFor` for late data. Adds
     * 1 credit and skips the cache.
     */
    network?: boolean;

    /**
     * Return fields extracted with your CSS rules or a prebuilt parser, as `parsed`.
     */
    parse?: boolean;

    /**
     * Return product details such as name, price, and availability.
     */
    product?: boolean;

    /**
     * Return a screenshot of the page.
     */
    screenshot?: boolean;
  }

  export interface InvalidURL {
    /**
     * Why it was rejected.
     */
    reason: string;

    /**
     * Rejected URL.
     */
    url: string;
  }

  /**
   * Page counts so far. Check `status` to know when the batch is done.
   */
  export interface Progress {
    /**
     * Pages that could not be scraped.
     */
    failed: number;

    /**
     * Pages not attempted yet. A link-following crawl reports `0` once it finishes.
     */
    pending: number;

    /**
     * Pages scraped successfully.
     */
    succeeded: number;
  }

  /**
   * Links to download the results. `null` until the batch finishes. Files are
   * deleted after 180 days.
   */
  export interface Results {
    /**
     * When these links expire, 24 hours after this response. Retrieve the batch again
     * for fresh ones.
     */
    expires_at: string;

    /**
     * Result files, in no particular order.
     */
    files: Array<Results.File>;
  }

  export namespace Results {
    export interface File {
      /**
       * Compressed file size in bytes.
       */
      bytes: number;

      /**
       * Number of result records in this file.
       */
      items: number;

      /**
       * Temporary download URL for a gzipped NDJSON file of result records.
       */
      url: string;
    }
  }

  /**
   * When the batch was created, started, and finished.
   */
  export interface Timing {
    /**
     * When the batch reached a final status. `null` until then.
     */
    completed_at: string | null;

    /**
     * When the batch was created.
     */
    created_at: string;

    /**
     * When scraping started. `null` until the batch is `running`.
     */
    started_at: string | null;
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchListResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Batches on this page.
   */
  data?: Array<BatchListResponse.Data>;

  /**
   * Whether more results are available after this page.
   */
  has_more?: boolean;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchListResponse.KeyMetadata;

  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor?: string | null;
}

export namespace BatchListResponse {
  /**
   * An asynchronous scrape or crawl job.
   */
  export interface Data {
    /**
     * Unique ID of the batch.
     */
    id: string;

    /**
     * Crawl settings as submitted.
     */
    crawl: BatchAPI.CrawlControls | null;

    /**
     * Credits reserved, refunded, and charged for the batch.
     */
    credits: Data.Credits;

    /**
     * Why the whole batch failed. Single page failures are counted in `page_errors`.
     */
    failure: BatchAPI.Failure | null;

    /**
     * Formats requested for each page, as submitted in `input.data.formats`.
     */
    formats: Data.Formats;

    /**
     * Page counts from your submission.
     */
    input: BatchAPI.Intake;

    /**
     * `scrape` for a URL list, `crawl` for a site crawl.
     */
    mode: 'scrape' | 'crawl';

    /**
     * Page failures grouped by error code, most common first. For the batch itself
     * failing, see `failure`.
     */
    page_errors: Array<BatchAPI.PageErrorCount>;

    /**
     * Page counts so far. Check `status` to know when the batch is done.
     */
    progress: Data.Progress;

    /**
     * Links to download the results. `null` until the batch finishes. Files are
     * deleted after 180 days.
     */
    results: Data.Results | null;

    /**
     * `pending` is being validated or waiting for a slot, `queued` is ready to start,
     * and `running` is scraping. `completed`, `cancelled`, and `failed` are final.
     */
    status: 'pending' | 'queued' | 'running' | 'cancelling' | 'completed' | 'cancelled' | 'failed';

    /**
     * Tags set when the batch was submitted.
     */
    tags: Array<string>;

    /**
     * When the batch was created, started, and finished.
     */
    timing: Data.Timing;

    /**
     * Access policy IDs applied to every page.
     */
    policies?: Array<string>;
  }

  export namespace Data {
    /**
     * Credits reserved, refunded, and charged for the batch.
     */
    export interface Credits {
      /**
       * `reserved` minus `refunded` plus `ocr_charged`.
       */
      net: number;

      /**
       * Credits charged for OCR when the batch finishes.
       */
      ocr_charged: number;

      /**
       * Credits returned when the batch finishes, such as for failed or skipped pages.
       */
      refunded: number;

      /**
       * Credits reserved before scraping starts. `0` while `pending`.
       */
      reserved: number;
    }

    /**
     * Formats requested for each page, as submitted in `input.data.formats`.
     */
    export interface Formats {
      /**
       * Return the original file or response body, untouched.
       */
      bytes?: boolean;

      /**
       * Report whether the page changed since your last scrape. Always reads the live
       * page, so `maxAgeMs` is ignored. Not available with ZDR.
       */
      changes?: boolean;

      /**
       * Return Markdown excerpts relevant to `highlightsParams.query`.
       */
      highlights?: boolean;

      /**
       * Return the rendered HTML.
       */
      html?: boolean;

      /**
       * Return the images found on the page.
       */
      images?: boolean;

      /**
       * Return structured data that matches your own schema (`jsonParams.schema`).
       */
      json?: boolean;

      /**
       * Return clean Markdown of the page, or a video's transcript.
       */
      markdown?: boolean;

      /**
       * Return the API responses a page loads, such as the JSON behind prices, from URLs
       * matching `networkParams.urls`. Raise `sharedParams.waitFor` for late data. Adds
       * 1 credit and skips the cache.
       */
      network?: boolean;

      /**
       * Return fields extracted with your CSS rules or a prebuilt parser, as `parsed`.
       */
      parse?: boolean;

      /**
       * Return product details such as name, price, and availability.
       */
      product?: boolean;

      /**
       * Return a screenshot of the page.
       */
      screenshot?: boolean;
    }

    /**
     * Page counts so far. Check `status` to know when the batch is done.
     */
    export interface Progress {
      /**
       * Pages that could not be scraped.
       */
      failed: number;

      /**
       * Pages not attempted yet. A link-following crawl reports `0` once it finishes.
       */
      pending: number;

      /**
       * Pages scraped successfully.
       */
      succeeded: number;
    }

    /**
     * Links to download the results. `null` until the batch finishes. Files are
     * deleted after 180 days.
     */
    export interface Results {
      /**
       * When these links expire, 24 hours after this response. Retrieve the batch again
       * for fresh ones.
       */
      expires_at: string;

      /**
       * Result files, in no particular order.
       */
      files: Array<Results.File>;
    }

    export namespace Results {
      export interface File {
        /**
         * Compressed file size in bytes.
         */
        bytes: number;

        /**
         * Number of result records in this file.
         */
        items: number;

        /**
         * Temporary download URL for a gzipped NDJSON file of result records.
         */
        url: string;
      }
    }

    /**
     * When the batch was created, started, and finished.
     */
    export interface Timing {
      /**
       * When the batch reached a final status. `null` until then.
       */
      completed_at: string | null;

      /**
       * When the batch was created.
       */
      created_at: string;

      /**
       * When scraping started. `null` until the batch is `running`.
       */
      started_at: string | null;
    }
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchDeleteResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * ID of the deleted batch.
   */
  id?: string;

  /**
   * Always `true`.
   */
  deleted?: boolean;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchDeleteResponse.KeyMetadata;
}

export namespace BatchDeleteResponse {
  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchCancelResponse {
  /**
   * Unique ID of the batch.
   */
  id: string;

  /**
   * Crawl settings as submitted.
   */
  crawl: CrawlControls | null;

  /**
   * Credits reserved for the batch.
   */
  credits: BatchCancelResponse.Credits;

  /**
   * Formats requested for each page, as submitted in `input.data.formats`.
   */
  formats: BatchCancelResponse.Formats;

  /**
   * Page counts from your submission.
   */
  input: Intake;

  /**
   * `scrape` for a URL list, `crawl` for a site crawl.
   */
  mode: 'scrape' | 'crawl';

  /**
   * Page failures so far, grouped by error code, most common first.
   */
  page_errors: Array<PageErrorCount>;

  /**
   * How far the batch got before cancellation.
   */
  progress: BatchCancelResponse.Progress;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Always `cancelling`. Pages in progress finish, then the batch becomes
   * `cancelled`.
   */
  status: 'cancelling';

  /**
   * Tags set when the batch was submitted.
   */
  tags: Array<string>;

  /**
   * When the batch was created and started.
   */
  timing: BatchCancelResponse.Timing;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchCancelResponse.KeyMetadata;
}

export namespace BatchCancelResponse {
  /**
   * Credits reserved for the batch.
   */
  export interface Credits {
    /**
     * Credits reserved for the batch. Unused credits are refunded once it reaches
     * `cancelled`.
     */
    reserved: number;
  }

  /**
   * Formats requested for each page, as submitted in `input.data.formats`.
   */
  export interface Formats {
    /**
     * Return the original file or response body, untouched.
     */
    bytes?: boolean;

    /**
     * Report whether the page changed since your last scrape. Always reads the live
     * page, so `maxAgeMs` is ignored. Not available with ZDR.
     */
    changes?: boolean;

    /**
     * Return Markdown excerpts relevant to `highlightsParams.query`.
     */
    highlights?: boolean;

    /**
     * Return the rendered HTML.
     */
    html?: boolean;

    /**
     * Return the images found on the page.
     */
    images?: boolean;

    /**
     * Return structured data that matches your own schema (`jsonParams.schema`).
     */
    json?: boolean;

    /**
     * Return clean Markdown of the page, or a video's transcript.
     */
    markdown?: boolean;

    /**
     * Return the API responses a page loads, such as the JSON behind prices, from URLs
     * matching `networkParams.urls`. Raise `sharedParams.waitFor` for late data. Adds
     * 1 credit and skips the cache.
     */
    network?: boolean;

    /**
     * Return fields extracted with your CSS rules or a prebuilt parser, as `parsed`.
     */
    parse?: boolean;

    /**
     * Return product details such as name, price, and availability.
     */
    product?: boolean;

    /**
     * Return a screenshot of the page.
     */
    screenshot?: boolean;
  }

  /**
   * How far the batch got before cancellation.
   */
  export interface Progress {
    /**
     * Pages that could not be scraped before cancellation.
     */
    failed: number;

    /**
     * Pages not yet attempted, which will be skipped.
     */
    pending: number;

    /**
     * Pages scraped successfully before cancellation.
     */
    succeeded: number;
  }

  /**
   * When the batch was created and started.
   */
  export interface Timing {
    /**
     * When the batch was created.
     */
    created_at: string;

    /**
     * When scraping started. `null` if the batch was cancelled before it started.
     */
    started_at: string | null;
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchClearStorageResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Always `null` after clearing the default.
   */
  storage: null;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchClearStorageResponse.KeyMetadata;
}

export namespace BatchClearStorageResponse {
  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchGetResultsResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Results on this page.
   */
  data?: Array<BatchGetResultsResponse.Ok | BatchGetResultsResponse.Error>;

  /**
   * Whether more results are available after this page.
   */
  has_more?: boolean;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchGetResultsResponse.KeyMetadata;

  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor?: string | null;
}

export namespace BatchGetResultsResponse {
  /**
   * A page where at least one requested format succeeded. Check `result.isPartial`
   * and each format's `success` for incomplete results.
   */
  export interface Ok {
    /**
     * Credits charged for this page, including OCR.
     */
    credits_used: number;

    /**
     * Scrape output, in the same shape as a `POST /web/scrape` response.
     */
    result: Ok.Result;

    /**
     * The page was scraped.
     */
    status: 'ok';

    /**
     * URL as submitted, or as discovered by the crawl.
     */
    url: string;

    /**
     * The `itemId` you submitted with this URL.
     */
    itemId?: string;

    /**
     * The `meta` you submitted with this URL.
     */
    meta?: { [key: string]: unknown };

    /**
     * Number of PDF pages read with OCR. Omitted when OCR did not run.
     */
    ocr_pages?: number;

    /**
     * When the page was fetched, in UTC. For a cache hit, when the cached copy was
     * fetched; otherwise, when this batch finished fetching the page, including
     * attempts that failed. Omitted when the batch never attempted the page, such as
     * when it ran out of time or browser capacity first.
     */
    scraped_at?: string;
  }

  export namespace Ok {
    /**
     * Scrape output, in the same shape as a `POST /web/scrape` response.
     */
    export interface Result {
      /**
       * The original response body, untouched by waits, actions, and filters.
       */
      bytes: Result.Bytes;

      /**
       * Cache status of this response.
       */
      cache_metadata: Result.CacheMetadata;

      /**
       * Whether the page's content changed since your last scrape with the same content
       * options. If the page appears incomplete, `changes` can fail with
       * `INCOMPLETE_CONTENT` even when Markdown succeeds. The previous baseline is
       * preserved. Retry the scrape.
       */
      changes: Result.Changes;

      /**
       * Excerpts that best match your query, in page order. `[Heading]` adds context;
       * `…` marks skipped text.
       */
      highlights: Result.Highlights;

      /**
       * Rendered HTML of the page, after content filters.
       */
      html: Result.HTML;

      /**
       * Images found on the page, after content filters. `[]` when there are none.
       */
      images: Result.Images;

      /**
       * Object matching `jsonParams.schema`.
       */
      json: Result.Json;

      /**
       * Page content as Markdown, after content filters.
       */
      markdown: Result.Markdown;

      /**
       * Page metadata. Fields are omitted when not found.
       */
      metadata: Result.Metadata;

      /**
       * Responses the page loaded from URLs matching `networkParams.urls`, in arrival
       * order. Up to 20, 2 MiB each.
       */
      network: Result.Network;

      /**
       * Fields extracted by `parseParams`. Custom rules return each field after content
       * filters, with `null` when nothing matches (`[]` for `list` rules). Prebuilt
       * parsers return the record or lists described under `parseParams.parser`.
       */
      parsed: Result.Parsed;

      /**
       * Product details found on the page.
       */
      product: Result.Product;

      /**
       * Browser profile used for this scrape. `null` when no profile was requested.
       */
      profile: Result.Profile | null;

      /**
       * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
       * support.
       */
      request_id: string;

      /**
       * Screenshot as a base64 image data URL.
       */
      screenshot: Result.Screenshot;

      /**
       * Final URL after redirects and browser actions, or the last one reached when the
       * site blocks the request.
       */
      url: string;

      /**
       * One outcome per browser action, in order. If the browser reports a failed or
       * skipped step, synchronous POST /v1/web/scrape returns any available HTML or
       * screenshot you requested. Check `actionsApplied` before using the capture.
       * Delivering one or both captures incurs a single 2-credit base charge. Normal
       * burst pricing and exemptions apply. Failed extractions cost nothing. Other
       * requested outputs report `ACTION_FAILED` unless the page was missing or the
       * request timed out. Without a capture, the same charge applies if any step failed
       * and a `perform` step was applied or failed. On timeout, the same charge applies
       * if a `perform` step was applied or failed, or a browser request containing one
       * was still in flight. A reply without action outcomes does not count. If the
       * browser reports a page or action failure and no attempt captures the page, the
       * same charge applies when the API cancels another attempt containing a `perform`,
       * even before that step starts. Normal 404 billing still applies.
       */
      actionsApplied?: Array<Result.ActionsApplied>;

      /**
       * `true` when at least one output succeeded and the request was incomplete. This
       * includes a capture returned after a failed or skipped action, even if all
       * requested formats succeeded. Absent otherwise.
       */
      isPartial?: true;

      /**
       * Credits this request used and your remaining balance.
       */
      key_metadata?: Result.KeyMetadata;
    }

    export namespace Result {
      /**
       * The original response body, untouched by waits, actions, and filters.
       */
      export interface Bytes {
        data: Bytes.Data | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Bytes {
        export interface Data {
          /**
           * Response body as base64, after HTTP decompression. Up to 50 MiB decoded.
           */
          base64: string;

          /**
           * `Content-Type` of the response.
           */
          contentType: string;
        }
      }

      /**
       * Cache status of this response.
       */
      export interface CacheMetadata {
        /**
         * Age of the cached data, in milliseconds. `0` for `miss` and `zdr`.
         */
        age_ms: number;

        /**
         * `hit` when served from cache, `miss` when fetched fresh, `zdr` when zero data
         * retention bypassed the cache.
         */
        status: 'hit' | 'miss' | 'zdr';
      }

      /**
       * Whether the page's content changed since your last scrape with the same content
       * options. If the page appears incomplete, `changes` can fail with
       * `INCOMPLETE_CONTENT` even when Markdown succeeds. The previous baseline is
       * preserved. Retry the scrape.
       */
      export interface Changes {
        /**
         * How the page compares with your last scrape of it.
         */
        data: Changes.Data | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Changes {
        /**
         * How the page compares with your last scrape of it.
         */
        export interface Data {
          /**
           * Each check on its own, whether or not `changesParams.compareBy` used it.
           */
          checks: Data.Checks;

          /**
           * Fingerprint of the page content. The same value means the same content.
           */
          contentHash: string;

          /**
           * Lines added (`+`) and removed (`-`) since your last scrape. Needs
           * `changesParams.diff`. `null` when nothing changed, or above 400 changed lines or
           * 200,000 characters.
           */
          diff: string | null;

          /**
           * When you last scraped this page. `null` when `status` is `new`.
           */
          previousScrapeAt: string | null;

          /**
           * `new` on your first scrape of this page with these content options, `changed`
           * when it differs from your last scrape, `unchanged` otherwise.
           */
          status: 'new' | 'changed' | 'unchanged';
        }

        export namespace Data {
          /**
           * Each check on its own, whether or not `changesParams.compareBy` used it.
           */
          export interface Checks {
            /**
             * Whether the page content changed since your last scrape. `null` when `status` is
             * `new`.
             */
            content: 'changed' | 'unchanged' | null;

            /**
             * Whether the page's `ETag` header changed since your last scrape. `null` when
             * either scrape had none.
             */
            etag: 'changed' | 'unchanged' | null;
          }
        }
      }

      /**
       * Excerpts that best match your query, in page order. `[Heading]` adds context;
       * `…` marks skipped text.
       */
      export interface Highlights {
        data: Array<string> | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Rendered HTML of the page, after content filters.
       */
      export interface HTML {
        data: string | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Images found on the page, after content filters. `[]` when there are none.
       */
      export interface Images {
        data: Array<Images.Data> | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Images {
        export interface Data {
          /**
           * Alt text. `null` when the image has none.
           */
          alt: string | null;

          /**
           * Image URL, or a data URI for inline images.
           */
          url: string;

          /**
           * What the image shows, such as a photo, logo, or icon. Requires `classification`
           * enrichment.
           */
          classification?:
            | 'photography'
            | 'illustration'
            | 'logo'
            | 'wordmark'
            | 'icon'
            | 'pattern'
            | 'graphic'
            | 'other';

          /**
           * Hosted copy of the image, valid for 24 hours after capture. Requires `file`
           * enrichment; not returned with ZDR.
           */
          fileUrl?: string;

          /**
           * Image height in pixels. Requires `dimensions` enrichment.
           */
          height?: number;

          /**
           * Image width in pixels. Requires `dimensions` enrichment.
           */
          width?: number;
        }
      }

      /**
       * Object matching `jsonParams.schema`.
       */
      export interface Json {
        data: { [key: string]: unknown } | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * `true` when the page was too long to read in full, so some values may be
         * missing.
         */
        isTruncated?: true;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Page content as Markdown, after content filters.
       */
      export interface Markdown {
        data: string | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;

        /**
         * Where the Markdown came from: `markdown-direct` (published by the site) or
         * `html-conversion` (converted from the page). Omitted for PDFs and other files.
         */
        source?: 'markdown-direct' | 'html-conversion';
      }

      /**
       * Page metadata. Fields are omitted when not found.
       */
      export interface Metadata {
        /**
         * Other meta tags that don't have their own field.
         */
        additionalMeta?: { [key: string]: string | Array<string> };

        /**
         * Alternate links from `link rel="alternate"` tags, as absolute URLs.
         */
        alternates?: Array<Metadata.Alternate>;

        /**
         * Author, when present.
         */
        author?: string;

        /**
         * Absolute canonical URL, when present.
         */
        canonicalUrl?: string;

        /**
         * Best description found on the page.
         */
        description?: string;

        /**
         * Absolute favicon URL, when present.
         */
        favicon?: string;

        /**
         * Headings (`h1` to `h6`) in page order, before any filtering. Up to 500.
         */
        headings?: Array<Metadata.Heading>;

        /**
         * Main preview image URL.
         */
        image?: string;

        /**
         * JSON-LD structured data blocks parsed from the page.
         */
        jsonLd?: Array<{ [key: string]: unknown }>;

        /**
         * Keywords from the page's `keywords` meta tag.
         */
        keywords?: Array<string>;

        /**
         * Page language, from the `html` `lang` attribute or language meta tags.
         */
        language?: string;

        /**
         * When the page was last modified, when present.
         */
        modifiedTime?: string;

        /**
         * Open Graph tags, with the `og:` prefix removed and keys in camelCase.
         */
        openGraph?: { [key: string]: string | Array<string> };

        /**
         * When the page was published, when present.
         */
        publishedTime?: string;

        /**
         * `robots` meta directive, when present.
         */
        robots?: string;

        /**
         * Name of the site or app.
         */
        siteName?: string;

        /**
         * Best title found on the page.
         */
        title?: string;

        /**
         * Twitter card tags, with the `twitter:` prefix removed and keys in camelCase.
         */
        twitter?: { [key: string]: string | Array<string> };
      }

      export namespace Metadata {
        export interface Alternate {
          /**
           * Absolute URL of the alternate version.
           */
          href: string;

          /**
           * Language or locale of the alternate version, when present.
           */
          hreflang?: string;

          /**
           * Title of the alternate version, when present.
           */
          title?: string;

          /**
           * MIME type of the alternate version, when present.
           */
          type?: string;
        }

        export interface Heading {
          /**
           * Heading level, from 1 (`h1`) to 6 (`h6`).
           */
          level: number;

          /**
           * Heading text with whitespace collapsed, truncated to 1000 characters.
           */
          text: string;
        }
      }

      /**
       * Responses the page loaded from URLs matching `networkParams.urls`, in arrival
       * order. Up to 20, 2 MiB each.
       */
      export interface Network {
        data: Array<Network.Data> | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Network {
        export interface Data {
          /**
           * Response body after HTTP decompression, as text or base64 per `encoding`.
           */
          body: string;

          /**
           * `utf8` for text, JSON, XML, and HTML bodies; `base64` for others.
           */
          encoding: 'utf8' | 'base64';

          /**
           * HTTP status code.
           */
          status: number;

          /**
           * URL of the request.
           */
          url: string;

          /**
           * `Content-Type` of the response. Absent when the response has none.
           */
          contentType?: string;
        }
      }

      /**
       * Fields extracted by `parseParams`. Custom rules return each field after content
       * filters, with `null` when nothing matches (`[]` for `list` rules). Prebuilt
       * parsers return the record or lists described under `parseParams.parser`.
       */
      export interface Parsed {
        data: { [key: string]: unknown } | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Prebuilt parser that ran, or `custom` for custom rules or when `parse` was not
         * requested.
         */
        type:
          | 'custom'
          | 'google-maps'
          | 'google-maps-reviews'
          | 'google-play'
          | 'google-play-reviews'
          | 'app-store'
          | 'app-store-reviews'
          | 'g2-reviews'
          | 'instagram-profile'
          | 'instagram-post'
          | 'instagram-feed'
          | 'tiktok-profile'
          | 'tiktok-video'
          | 'tiktok-feed'
          | 'tiktok-comments'
          | 'tiktok-followers'
          | 'tiktok-following'
          | 'tiktok-user-search'
          | 'reddit-post'
          | 'reddit-search'
          | 'reddit-subreddit'
          | 'reddit-user'
          | 'yelp-search'
          | 'yelp-reviews'
          | 'tripadvisor-reviews'
          | 'amazon-search'
          | 'amazon-product'
          | 'amazon-pricing'
          | 'amazon-bestsellers'
          | 'amazon-seller'
          | 'amazon-reviews'
          | 'poshmark-listing'
          | 'poshmark-search'
          | 'shopgoodwill-item'
          | 'shopgoodwill-search'
          | 'goat-product'
          | 'goat-search'
          | 'stockx-product'
          | 'stockx-search'
          | 'farfetch-product'
          | 'farfetch-search'
          | 'ebay-listing'
          | 'ebay-search'
          | 'emails'
          | 'phone-numbers'
          | 'links';

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Product details found on the page.
       */
      export interface Product {
        data: Product.Data | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Product {
        export interface Data {
          /**
           * Whether the page is a product detail page.
           */
          isProductPage: boolean;

          /**
           * The extracted product. `null` when the page is not a product detail page.
           */
          product: Data.Product | null;
        }

        export namespace Data {
          /**
           * The extracted product. `null` when the page is not a product detail page.
           */
          export interface Product {
            /**
             * Stock or ordering availability.
             */
            availability:
              | 'in_stock'
              | 'out_of_stock'
              | 'limited_availability'
              | 'preorder'
              | 'backorder'
              | 'made_to_order'
              | 'discontinued'
              | null;

            /**
             * Brand or vendor.
             */
            brand: string | null;

            /**
             * Product category.
             */
            category: string | null;

            /**
             * ISO 4217 currency code of `price`.
             */
            currency: string | null;

            /**
             * Product description.
             */
            description: string | null;

            /**
             * Product dimensions as shown on the page.
             */
            dimensions: Array<string>;

            /**
             * Key features and specifications.
             */
            features: Array<string>;

            /**
             * Product image URLs, main image first.
             */
            images: Array<string>;

            /**
             * Main product image URL.
             */
            imageUrl: string | null;

            /**
             * Product name.
             */
            name: string;

            /**
             * Current price.
             */
            price: number | null;

            /**
             * List price before any discount.
             */
            regularPrice: number | null;

            /**
             * Product identifier such as a SKU or model number.
             */
            sku: string | null;

            /**
             * Product tags.
             */
            tags: Array<string>;

            /**
             * Intended audience.
             */
            targetAudience: Array<string>;

            /**
             * Product variants, such as colors or sizes. May not include every variant the
             * store offers.
             */
            variants: Array<Product.Variant>;
          }

          export namespace Product {
            export interface Variant {
              /**
               * What sets this variant apart, such as color, size, material, or pattern.
               */
              attributes: { [key: string]: string };

              /**
               * Image URLs for this variant.
               */
              images: Array<string>;

              /**
               * SKU of this variant. `null` when not stated.
               */
              sku: string | null;

              /**
               * URL of this variant, when available. Variants can share a URL.
               */
              url: string | null;

              /**
               * Stock or ordering availability of this variant.
               */
              availability?:
                | 'in_stock'
                | 'out_of_stock'
                | 'limited_availability'
                | 'preorder'
                | 'backorder'
                | 'made_to_order'
                | 'discontinued'
                | null;

              /**
               * Currency code of `price`, such as `USD` or `EUR`, when stated.
               */
              currency?: string | null;

              /**
               * Price of this variant, when stated.
               */
              price?: number | null;
            }
          }
        }
      }

      /**
       * Browser profile used for this scrape. `null` when no profile was requested.
       */
      export interface Profile {
        /**
         * ID of the browser profile. Save it, then pass it as
         * `sharedParams.profile.profileId` to scrape as this user again.
         */
        id: string;
      }

      /**
       * Screenshot as a base64 image data URL.
       */
      export interface Screenshot {
        data: string | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export interface ActionsApplied {
        instruction: string;

        /**
         * `applied` when the result was confirmed on the page, `failed` when it wasn't,
         * and `skipped` when the action never ran.
         */
        status: 'applied' | 'failed' | 'skipped';

        /**
         * What on the page confirmed the action worked.
         */
        completionEvidence?: string;

        durationMs?: number;

        error?: string;

        method?: string;

        targetDescription?: string;
      }

      /**
       * Credits this request used and your remaining balance.
       */
      export interface KeyMetadata {
        /**
         * Credits charged for this request.
         */
        credits_consumed: number;

        /**
         * Credits your organization has left after this request.
         */
        credits_remaining: number;

        /**
         * True when this request ran above the normal concurrency limit at 2× the usual
         * credit cost.
         */
        burst?: boolean;
      }
    }
  }

  /**
   * A page that could not be scraped.
   */
  export interface Error {
    /**
     * Machine-readable error code, such as `NOT_FOUND`.
     */
    error_code: string;

    /**
     * Human-readable explanation of the error.
     */
    message: string;

    /**
     * The page could not be scraped.
     */
    status: 'error';

    /**
     * URL as submitted, or as discovered by the crawl.
     */
    url: string;

    /**
     * Credits charged for this page, including OCR.
     */
    credits_used?: number;

    /**
     * The `itemId` you submitted with this URL.
     */
    itemId?: string;

    /**
     * The `meta` you submitted with this URL.
     */
    meta?: { [key: string]: unknown };

    /**
     * Number of PDF pages read with OCR. Omitted when OCR did not run.
     */
    ocr_pages?: number;

    /**
     * Errors for each format. Omitted when the page couldn't be scraped at all.
     */
    result?: Error.Result;

    /**
     * When the page was fetched, in UTC. For a cache hit, when the cached copy was
     * fetched; otherwise, when this batch finished fetching the page, including
     * attempts that failed. Omitted when the batch never attempted the page, such as
     * when it ran out of time or browser capacity first.
     */
    scraped_at?: string;
  }

  export namespace Error {
    /**
     * Errors for each format. Omitted when the page couldn't be scraped at all.
     */
    export interface Result {
      /**
       * The original response body, untouched by waits, actions, and filters.
       */
      bytes: Result.Bytes;

      /**
       * Cache status of this response.
       */
      cache_metadata: Result.CacheMetadata;

      /**
       * Whether the page's content changed since your last scrape with the same content
       * options. If the page appears incomplete, `changes` can fail with
       * `INCOMPLETE_CONTENT` even when Markdown succeeds. The previous baseline is
       * preserved. Retry the scrape.
       */
      changes: Result.Changes;

      /**
       * Excerpts that best match your query, in page order. `[Heading]` adds context;
       * `…` marks skipped text.
       */
      highlights: Result.Highlights;

      /**
       * Rendered HTML of the page, after content filters.
       */
      html: Result.HTML;

      /**
       * Images found on the page, after content filters. `[]` when there are none.
       */
      images: Result.Images;

      /**
       * Object matching `jsonParams.schema`.
       */
      json: Result.Json;

      /**
       * Page content as Markdown, after content filters.
       */
      markdown: Result.Markdown;

      /**
       * Page metadata. Fields are omitted when not found.
       */
      metadata: Result.Metadata;

      /**
       * Responses the page loaded from URLs matching `networkParams.urls`, in arrival
       * order. Up to 20, 2 MiB each.
       */
      network: Result.Network;

      /**
       * Fields extracted by `parseParams`. Custom rules return each field after content
       * filters, with `null` when nothing matches (`[]` for `list` rules). Prebuilt
       * parsers return the record or lists described under `parseParams.parser`.
       */
      parsed: Result.Parsed;

      /**
       * Product details found on the page.
       */
      product: Result.Product;

      /**
       * Browser profile used for this scrape. `null` when no profile was requested.
       */
      profile: Result.Profile | null;

      /**
       * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
       * support.
       */
      request_id: string;

      /**
       * Screenshot as a base64 image data URL.
       */
      screenshot: Result.Screenshot;

      /**
       * Final URL after redirects and browser actions, or the last one reached when the
       * site blocks the request.
       */
      url: string;

      /**
       * One outcome per browser action, in order. If the browser reports a failed or
       * skipped step, synchronous POST /v1/web/scrape returns any available HTML or
       * screenshot you requested. Check `actionsApplied` before using the capture.
       * Delivering one or both captures incurs a single 2-credit base charge. Normal
       * burst pricing and exemptions apply. Failed extractions cost nothing. Other
       * requested outputs report `ACTION_FAILED` unless the page was missing or the
       * request timed out. Without a capture, the same charge applies if any step failed
       * and a `perform` step was applied or failed. On timeout, the same charge applies
       * if a `perform` step was applied or failed, or a browser request containing one
       * was still in flight. A reply without action outcomes does not count. If the
       * browser reports a page or action failure and no attempt captures the page, the
       * same charge applies when the API cancels another attempt containing a `perform`,
       * even before that step starts. Normal 404 billing still applies.
       */
      actionsApplied?: Array<Result.ActionsApplied>;

      /**
       * `true` when at least one output succeeded and the request was incomplete. This
       * includes a capture returned after a failed or skipped action, even if all
       * requested formats succeeded. Absent otherwise.
       */
      isPartial?: true;

      /**
       * Credits this request used and your remaining balance.
       */
      key_metadata?: Result.KeyMetadata;
    }

    export namespace Result {
      /**
       * The original response body, untouched by waits, actions, and filters.
       */
      export interface Bytes {
        data: Bytes.Data | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Bytes {
        export interface Data {
          /**
           * Response body as base64, after HTTP decompression. Up to 50 MiB decoded.
           */
          base64: string;

          /**
           * `Content-Type` of the response.
           */
          contentType: string;
        }
      }

      /**
       * Cache status of this response.
       */
      export interface CacheMetadata {
        /**
         * Age of the cached data, in milliseconds. `0` for `miss` and `zdr`.
         */
        age_ms: number;

        /**
         * `hit` when served from cache, `miss` when fetched fresh, `zdr` when zero data
         * retention bypassed the cache.
         */
        status: 'hit' | 'miss' | 'zdr';
      }

      /**
       * Whether the page's content changed since your last scrape with the same content
       * options. If the page appears incomplete, `changes` can fail with
       * `INCOMPLETE_CONTENT` even when Markdown succeeds. The previous baseline is
       * preserved. Retry the scrape.
       */
      export interface Changes {
        /**
         * How the page compares with your last scrape of it.
         */
        data: Changes.Data | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Changes {
        /**
         * How the page compares with your last scrape of it.
         */
        export interface Data {
          /**
           * Each check on its own, whether or not `changesParams.compareBy` used it.
           */
          checks: Data.Checks;

          /**
           * Fingerprint of the page content. The same value means the same content.
           */
          contentHash: string;

          /**
           * Lines added (`+`) and removed (`-`) since your last scrape. Needs
           * `changesParams.diff`. `null` when nothing changed, or above 400 changed lines or
           * 200,000 characters.
           */
          diff: string | null;

          /**
           * When you last scraped this page. `null` when `status` is `new`.
           */
          previousScrapeAt: string | null;

          /**
           * `new` on your first scrape of this page with these content options, `changed`
           * when it differs from your last scrape, `unchanged` otherwise.
           */
          status: 'new' | 'changed' | 'unchanged';
        }

        export namespace Data {
          /**
           * Each check on its own, whether or not `changesParams.compareBy` used it.
           */
          export interface Checks {
            /**
             * Whether the page content changed since your last scrape. `null` when `status` is
             * `new`.
             */
            content: 'changed' | 'unchanged' | null;

            /**
             * Whether the page's `ETag` header changed since your last scrape. `null` when
             * either scrape had none.
             */
            etag: 'changed' | 'unchanged' | null;
          }
        }
      }

      /**
       * Excerpts that best match your query, in page order. `[Heading]` adds context;
       * `…` marks skipped text.
       */
      export interface Highlights {
        data: Array<string> | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Rendered HTML of the page, after content filters.
       */
      export interface HTML {
        data: string | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Images found on the page, after content filters. `[]` when there are none.
       */
      export interface Images {
        data: Array<Images.Data> | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Images {
        export interface Data {
          /**
           * Alt text. `null` when the image has none.
           */
          alt: string | null;

          /**
           * Image URL, or a data URI for inline images.
           */
          url: string;

          /**
           * What the image shows, such as a photo, logo, or icon. Requires `classification`
           * enrichment.
           */
          classification?:
            | 'photography'
            | 'illustration'
            | 'logo'
            | 'wordmark'
            | 'icon'
            | 'pattern'
            | 'graphic'
            | 'other';

          /**
           * Hosted copy of the image, valid for 24 hours after capture. Requires `file`
           * enrichment; not returned with ZDR.
           */
          fileUrl?: string;

          /**
           * Image height in pixels. Requires `dimensions` enrichment.
           */
          height?: number;

          /**
           * Image width in pixels. Requires `dimensions` enrichment.
           */
          width?: number;
        }
      }

      /**
       * Object matching `jsonParams.schema`.
       */
      export interface Json {
        data: { [key: string]: unknown } | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * `true` when the page was too long to read in full, so some values may be
         * missing.
         */
        isTruncated?: true;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Page content as Markdown, after content filters.
       */
      export interface Markdown {
        data: string | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;

        /**
         * Where the Markdown came from: `markdown-direct` (published by the site) or
         * `html-conversion` (converted from the page). Omitted for PDFs and other files.
         */
        source?: 'markdown-direct' | 'html-conversion';
      }

      /**
       * Page metadata. Fields are omitted when not found.
       */
      export interface Metadata {
        /**
         * Other meta tags that don't have their own field.
         */
        additionalMeta?: { [key: string]: string | Array<string> };

        /**
         * Alternate links from `link rel="alternate"` tags, as absolute URLs.
         */
        alternates?: Array<Metadata.Alternate>;

        /**
         * Author, when present.
         */
        author?: string;

        /**
         * Absolute canonical URL, when present.
         */
        canonicalUrl?: string;

        /**
         * Best description found on the page.
         */
        description?: string;

        /**
         * Absolute favicon URL, when present.
         */
        favicon?: string;

        /**
         * Headings (`h1` to `h6`) in page order, before any filtering. Up to 500.
         */
        headings?: Array<Metadata.Heading>;

        /**
         * Main preview image URL.
         */
        image?: string;

        /**
         * JSON-LD structured data blocks parsed from the page.
         */
        jsonLd?: Array<{ [key: string]: unknown }>;

        /**
         * Keywords from the page's `keywords` meta tag.
         */
        keywords?: Array<string>;

        /**
         * Page language, from the `html` `lang` attribute or language meta tags.
         */
        language?: string;

        /**
         * When the page was last modified, when present.
         */
        modifiedTime?: string;

        /**
         * Open Graph tags, with the `og:` prefix removed and keys in camelCase.
         */
        openGraph?: { [key: string]: string | Array<string> };

        /**
         * When the page was published, when present.
         */
        publishedTime?: string;

        /**
         * `robots` meta directive, when present.
         */
        robots?: string;

        /**
         * Name of the site or app.
         */
        siteName?: string;

        /**
         * Best title found on the page.
         */
        title?: string;

        /**
         * Twitter card tags, with the `twitter:` prefix removed and keys in camelCase.
         */
        twitter?: { [key: string]: string | Array<string> };
      }

      export namespace Metadata {
        export interface Alternate {
          /**
           * Absolute URL of the alternate version.
           */
          href: string;

          /**
           * Language or locale of the alternate version, when present.
           */
          hreflang?: string;

          /**
           * Title of the alternate version, when present.
           */
          title?: string;

          /**
           * MIME type of the alternate version, when present.
           */
          type?: string;
        }

        export interface Heading {
          /**
           * Heading level, from 1 (`h1`) to 6 (`h6`).
           */
          level: number;

          /**
           * Heading text with whitespace collapsed, truncated to 1000 characters.
           */
          text: string;
        }
      }

      /**
       * Responses the page loaded from URLs matching `networkParams.urls`, in arrival
       * order. Up to 20, 2 MiB each.
       */
      export interface Network {
        data: Array<Network.Data> | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Network {
        export interface Data {
          /**
           * Response body after HTTP decompression, as text or base64 per `encoding`.
           */
          body: string;

          /**
           * `utf8` for text, JSON, XML, and HTML bodies; `base64` for others.
           */
          encoding: 'utf8' | 'base64';

          /**
           * HTTP status code.
           */
          status: number;

          /**
           * URL of the request.
           */
          url: string;

          /**
           * `Content-Type` of the response. Absent when the response has none.
           */
          contentType?: string;
        }
      }

      /**
       * Fields extracted by `parseParams`. Custom rules return each field after content
       * filters, with `null` when nothing matches (`[]` for `list` rules). Prebuilt
       * parsers return the record or lists described under `parseParams.parser`.
       */
      export interface Parsed {
        data: { [key: string]: unknown } | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Prebuilt parser that ran, or `custom` for custom rules or when `parse` was not
         * requested.
         */
        type:
          | 'custom'
          | 'google-maps'
          | 'google-maps-reviews'
          | 'google-play'
          | 'google-play-reviews'
          | 'app-store'
          | 'app-store-reviews'
          | 'g2-reviews'
          | 'instagram-profile'
          | 'instagram-post'
          | 'instagram-feed'
          | 'tiktok-profile'
          | 'tiktok-video'
          | 'tiktok-feed'
          | 'tiktok-comments'
          | 'tiktok-followers'
          | 'tiktok-following'
          | 'tiktok-user-search'
          | 'reddit-post'
          | 'reddit-search'
          | 'reddit-subreddit'
          | 'reddit-user'
          | 'yelp-search'
          | 'yelp-reviews'
          | 'tripadvisor-reviews'
          | 'amazon-search'
          | 'amazon-product'
          | 'amazon-pricing'
          | 'amazon-bestsellers'
          | 'amazon-seller'
          | 'amazon-reviews'
          | 'poshmark-listing'
          | 'poshmark-search'
          | 'shopgoodwill-item'
          | 'shopgoodwill-search'
          | 'goat-product'
          | 'goat-search'
          | 'stockx-product'
          | 'stockx-search'
          | 'farfetch-product'
          | 'farfetch-search'
          | 'ebay-listing'
          | 'ebay-search'
          | 'emails'
          | 'phone-numbers'
          | 'links';

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      /**
       * Product details found on the page.
       */
      export interface Product {
        data: Product.Data | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export namespace Product {
        export interface Data {
          /**
           * Whether the page is a product detail page.
           */
          isProductPage: boolean;

          /**
           * The extracted product. `null` when the page is not a product detail page.
           */
          product: Data.Product | null;
        }

        export namespace Data {
          /**
           * The extracted product. `null` when the page is not a product detail page.
           */
          export interface Product {
            /**
             * Stock or ordering availability.
             */
            availability:
              | 'in_stock'
              | 'out_of_stock'
              | 'limited_availability'
              | 'preorder'
              | 'backorder'
              | 'made_to_order'
              | 'discontinued'
              | null;

            /**
             * Brand or vendor.
             */
            brand: string | null;

            /**
             * Product category.
             */
            category: string | null;

            /**
             * ISO 4217 currency code of `price`.
             */
            currency: string | null;

            /**
             * Product description.
             */
            description: string | null;

            /**
             * Product dimensions as shown on the page.
             */
            dimensions: Array<string>;

            /**
             * Key features and specifications.
             */
            features: Array<string>;

            /**
             * Product image URLs, main image first.
             */
            images: Array<string>;

            /**
             * Main product image URL.
             */
            imageUrl: string | null;

            /**
             * Product name.
             */
            name: string;

            /**
             * Current price.
             */
            price: number | null;

            /**
             * List price before any discount.
             */
            regularPrice: number | null;

            /**
             * Product identifier such as a SKU or model number.
             */
            sku: string | null;

            /**
             * Product tags.
             */
            tags: Array<string>;

            /**
             * Intended audience.
             */
            targetAudience: Array<string>;

            /**
             * Product variants, such as colors or sizes. May not include every variant the
             * store offers.
             */
            variants: Array<Product.Variant>;
          }

          export namespace Product {
            export interface Variant {
              /**
               * What sets this variant apart, such as color, size, material, or pattern.
               */
              attributes: { [key: string]: string };

              /**
               * Image URLs for this variant.
               */
              images: Array<string>;

              /**
               * SKU of this variant. `null` when not stated.
               */
              sku: string | null;

              /**
               * URL of this variant, when available. Variants can share a URL.
               */
              url: string | null;

              /**
               * Stock or ordering availability of this variant.
               */
              availability?:
                | 'in_stock'
                | 'out_of_stock'
                | 'limited_availability'
                | 'preorder'
                | 'backorder'
                | 'made_to_order'
                | 'discontinued'
                | null;

              /**
               * Currency code of `price`, such as `USD` or `EUR`, when stated.
               */
              currency?: string | null;

              /**
               * Price of this variant, when stated.
               */
              price?: number | null;
            }
          }
        }
      }

      /**
       * Browser profile used for this scrape. `null` when no profile was requested.
       */
      export interface Profile {
        /**
         * ID of the browser profile. Save it, then pass it as
         * `sharedParams.profile.profileId` to scrape as this user again.
         */
        id: string;
      }

      /**
       * Screenshot as a base64 image data URL.
       */
      export interface Screenshot {
        data: string | null;

        /**
         * Whether you requested this output in `formats`.
         */
        requested: boolean;

        /**
         * `true` when the output succeeded, `false` when it failed, `null` when it was not
         * requested.
         */
        success: boolean | null;

        /**
         * Machine-readable error code. Present only when `success` is `false`.
         */
        error_code?: string;

        /**
         * Human-readable explanation of the error and how to resolve it.
         */
        message?: string;
      }

      export interface ActionsApplied {
        instruction: string;

        /**
         * `applied` when the result was confirmed on the page, `failed` when it wasn't,
         * and `skipped` when the action never ran.
         */
        status: 'applied' | 'failed' | 'skipped';

        /**
         * What on the page confirmed the action worked.
         */
        completionEvidence?: string;

        durationMs?: number;

        error?: string;

        method?: string;

        targetDescription?: string;
      }

      /**
       * Credits this request used and your remaining balance.
       */
      export interface KeyMetadata {
        /**
         * Credits charged for this request.
         */
        credits_consumed: number;

        /**
         * Credits your organization has left after this request.
         */
        credits_remaining: number;

        /**
         * True when this request ran above the normal concurrency limit at 2× the usual
         * credit cost.
         */
        burst?: boolean;
      }
    }
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchSetStorageResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Amazon S3 destination for batch results. Allow the Context.dev delivery role to
   * use `s3:PutObject` on the prefix only when `aws:PrincipalTag/organization_id`
   * equals your Context.dev organization ID. Results remain available from
   * `GET /batch/{batch_id}/results` even if an upload fails.
   */
  storage: Storage;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchSetStorageResponse.KeyMetadata;
}

export namespace BatchSetStorageResponse {
  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchSubmitResponse {
  /**
   * Unique ID of the batch. Pass it to `GET /batch/{batch_id}` to track progress.
   */
  id: string;

  /**
   * Cache status of this response.
   */
  cache_metadata: BatchSubmitResponse.CacheMetadata;

  /**
   * Crawl settings as submitted.
   */
  crawl: CrawlControls | null;

  /**
   * When the batch was created.
   */
  created_at: string;

  /**
   * Credits reserved for the batch.
   */
  credits: BatchSubmitResponse.Credits;

  /**
   * Formats requested for each page, as submitted in `input.data.formats`.
   */
  formats: BatchSubmitResponse.Formats;

  /**
   * Page counts from your submission.
   */
  input: Intake;

  /**
   * URLs rejected from your list, up to the first 100.
   */
  invalid_urls: Array<BatchSubmitResponse.InvalidURL>;

  /**
   * `scrape` for a URL list, `crawl` for a site crawl.
   */
  mode: 'scrape' | 'crawl';

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * `pending` is being validated or waiting for a slot, `queued` is ready to start,
   * and `running` is scraping. `completed`, `cancelled`, and `failed` are final.
   */
  status: 'pending' | 'queued' | 'running' | 'cancelling' | 'completed' | 'cancelled' | 'failed';

  /**
   * Tags set when the batch was submitted.
   */
  tags: Array<string>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: BatchSubmitResponse.KeyMetadata;

  /**
   * Secret for verifying this batch's webhooks with `X-Context-Signature`. Returned
   * only here, so store it.
   */
  webhook_secret?: string;
}

export namespace BatchSubmitResponse {
  /**
   * Cache status of this response.
   */
  export interface CacheMetadata {
    /**
     * Age of the cached data, in milliseconds. `0` for `miss` and `zdr`.
     */
    age_ms: number;

    /**
     * `hit` when served from cache, `miss` when fetched fresh, `zdr` when zero data
     * retention bypassed the cache.
     */
    status: 'hit' | 'miss' | 'zdr';
  }

  /**
   * Credits reserved for the batch.
   */
  export interface Credits {
    /**
     * Credits reserved after validation, before scraping starts. `0` while `pending`.
     */
    reserved: number;
  }

  /**
   * Formats requested for each page, as submitted in `input.data.formats`.
   */
  export interface Formats {
    /**
     * Return the original file or response body, untouched.
     */
    bytes?: boolean;

    /**
     * Report whether the page changed since your last scrape. Always reads the live
     * page, so `maxAgeMs` is ignored. Not available with ZDR.
     */
    changes?: boolean;

    /**
     * Return Markdown excerpts relevant to `highlightsParams.query`.
     */
    highlights?: boolean;

    /**
     * Return the rendered HTML.
     */
    html?: boolean;

    /**
     * Return the images found on the page.
     */
    images?: boolean;

    /**
     * Return structured data that matches your own schema (`jsonParams.schema`).
     */
    json?: boolean;

    /**
     * Return clean Markdown of the page, or a video's transcript.
     */
    markdown?: boolean;

    /**
     * Return the API responses a page loads, such as the JSON behind prices, from URLs
     * matching `networkParams.urls`. Raise `sharedParams.waitFor` for late data. Adds
     * 1 credit and skips the cache.
     */
    network?: boolean;

    /**
     * Return fields extracted with your CSS rules or a prebuilt parser, as `parsed`.
     */
    parse?: boolean;

    /**
     * Return product details such as name, price, and availability.
     */
    product?: boolean;

    /**
     * Return a screenshot of the page.
     */
    screenshot?: boolean;
  }

  export interface InvalidURL {
    /**
     * Why it was rejected.
     */
    reason: string;

    /**
     * Rejected URL.
     */
    url: string;
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface BatchListParams {
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;

  /**
   * Maximum number of batches to return per page.
   */
  limit?: number;

  /**
   * Text to search for in batch IDs, start URLs, sitemap domains, and tags.
   */
  q?: string;

  /**
   * How `q` matches. `prefix` (default) matches the start of a term, for search as
   * you type. `exact` matches whole terms.
   */
  search_type?: 'exact' | 'prefix';

  /**
   * Filter by batch status.
   */
  status?: 'pending' | 'queued' | 'running' | 'cancelling' | 'completed' | 'cancelled' | 'failed';

  /**
   * Comma-separated tags. Returns batches that have any of them.
   */
  tags?: string | Array<string>;
}

export interface BatchGetResultsParams {
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;

  /**
   * Maximum number of results to return per page. Pages can hold fewer to stay under
   * about 8 MB, so rely on `next_cursor`.
   */
  limit?: number;
}

export interface BatchSetStorageParams {
  /**
   * Destination service for batch result files.
   */
  type: 's3';

  /**
   * S3 bucket and optional prefix. Each gzipped NDJSON file is written under the
   * batch ID, for example
   * `s3://my-bucket/context-dev/batch_9f2c8a/part-0.ndjson.gz`.
   */
  url: string;
}

export interface BatchSubmitParams {
  /**
   * Body param: What to scrape: a list of URLs (`scrape`) or a site crawl (`crawl`).
   */
  input: BatchSubmitParams.Scrape | BatchSubmitParams.Crawl;

  /**
   * Body param: IDs of access policies to apply to every page. A URL must pass all
   * of them. Access policies must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Body param: Amazon S3 destination for batch results. Allow the Context.dev
   * delivery role to use `s3:PutObject` on the prefix only when
   * `aws:PrincipalTag/organization_id` equals your Context.dev organization ID.
   * Results remain available from `GET /batch/{batch_id}/results` even if an upload
   * fails.
   */
  storage?: Storage;

  /**
   * Body param: Tags to store on the batch. Filter `GET /batch/list` by them later.
   */
  tags?: Array<string>;

  /**
   * Body param: Webhook to notify when the batch finishes. Pass `retry: {}` for
   * automatic retries, or omit `retry` for a single attempt.
   */
  webhook?: BatchSubmitParams.Webhook;

  /**
   * Header param: Unique key for this submission. Retrying with the same key and
   * body returns the original batch instead of a new one.
   */
  'Idempotency-Key'?: string;
}

export namespace BatchSubmitParams {
  /**
   * Scrape a list of up to 100,000 URLs.
   */
  export interface Scrape {
    /**
     * URLs to scrape, with the formats and options to apply to each page.
     */
    data: Scrape.BatchUnifiedScrapeData | Scrape.Markdown | Scrape.HTML;

    /**
     * Scrape the pages in `data.urls`.
     */
    mode: 'scrape';
  }

  export namespace Scrape {
    /**
     * The same formats and options as `POST /web/scrape`, with `urls` in place of
     * `url`. Options apply to every page.
     */
    export interface BatchUnifiedScrapeData {
      /**
       * Outputs to return. Turn on as many as you need in one request.
       */
      formats: BatchUnifiedScrapeData.Formats;

      /**
       * Pages to scrape, up to 100,000.
       */
      urls: Array<BatchUnifiedScrapeData.URL>;

      /**
       * Options for the `changes` output. Use with `formats.changes: true`.
       */
      changesParams?: BatchUnifiedScrapeData.ChangesParams;

      /**
       * Query for the `highlights` output. Required with `formats.highlights: true`.
       */
      highlightsParams?: BatchUnifiedScrapeData.HighlightsParams;

      /**
       * Options for the `images` output. Use with `formats.images: true`.
       */
      imageParams?: BatchUnifiedScrapeData.ImageParams;

      /**
       * Schema and instructions for the `json` output. Required with
       * `formats.json: true`.
       */
      jsonParams?: BatchUnifiedScrapeData.JsonParams;

      /**
       * Options for the `markdown` output. Use with `formats.markdown: true`.
       */
      markdownParams?: BatchUnifiedScrapeData.MarkdownParams;

      /**
       * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
       * Defaults to 3 days.
       */
      maxAgeMs?: number;

      /**
       * URL patterns for the `network` output. Required with `formats.network: true`.
       */
      networkParams?: BatchUnifiedScrapeData.NetworkParams;

      /**
       * Your own CSS rules or a prebuilt parser, for the `parsed` output. Required with
       * `formats.parse: true`.
       */
      parseParams?: BatchUnifiedScrapeData.CustomParser | BatchUnifiedScrapeData.PrebuiltParser;

      /**
       * Options for the `product` output. Use with `formats.product: true`.
       */
      productParams?: BatchUnifiedScrapeData.ProductParams;

      /**
       * Options for the `screenshot` output. Use with `formats.screenshot: true`.
       */
      screenshotParams?: BatchUnifiedScrapeData.ScreenshotParams;

      /**
       * Browser and content settings for every output.
       */
      sharedParams?: BatchUnifiedScrapeData.SharedParams;

      /**
       * Labels for this request. Filter usage and logs by them in the dashboard or with
       * `GET /org/logs`.
       */
      tags?: Array<string>;

      /**
       * Time limit for each page, with the same behavior and defaults as in
       * `POST /web/scrape`.
       */
      timeoutOpts?: BatchUnifiedScrapeData.TimeoutOpts;

      /**
       * Not available for batches, because batches store their results. `enabled`
       * returns `ZDR_NOT_SUPPORTED`.
       */
      zdr?: 'disabled';
    }

    export namespace BatchUnifiedScrapeData {
      /**
       * Outputs to return. Turn on as many as you need in one request.
       */
      export interface Formats {
        /**
         * Return the original file or response body, untouched.
         */
        bytes?: boolean;

        /**
         * Report whether the page changed since your last scrape. Always reads the live
         * page, so `maxAgeMs` is ignored. Not available with ZDR.
         */
        changes?: boolean;

        /**
         * Return Markdown excerpts relevant to `highlightsParams.query`.
         */
        highlights?: boolean;

        /**
         * Return the rendered HTML.
         */
        html?: boolean;

        /**
         * Return the images found on the page.
         */
        images?: boolean;

        /**
         * Return structured data that matches your own schema (`jsonParams.schema`).
         */
        json?: boolean;

        /**
         * Return clean Markdown of the page, or a video's transcript.
         */
        markdown?: boolean;

        /**
         * Return the API responses a page loads, such as the JSON behind prices, from URLs
         * matching `networkParams.urls`. Raise `sharedParams.waitFor` for late data. Adds
         * 1 credit and skips the cache.
         */
        network?: boolean;

        /**
         * Return fields extracted with your CSS rules or a prebuilt parser, as `parsed`.
         */
        parse?: boolean;

        /**
         * Return product details such as name, price, and availability.
         */
        product?: boolean;

        /**
         * Return a screenshot of the page.
         */
        screenshot?: boolean;
      }

      /**
       * A page to scrape, with optional `itemId` and `meta` to match it to its result.
       */
      export interface URL {
        /**
         * URL of the page.
         */
        url: string;

        /**
         * Your ID for this page, returned with its result. The same URL can use different
         * IDs.
         */
        itemId?: string;

        /**
         * Custom JSON returned unchanged with this page's result.
         */
        meta?: { [key: string]: unknown };
      }

      /**
       * Options for the `changes` output. Use with `formats.changes: true`.
       */
      export interface ChangesParams {
        /**
         * What counts as a change: `content` compares the page content, `etag` compares
         * its `ETag` header. Any one can trigger it. `etag` falls back to `content` when
         * the page has none.
         */
        compareBy?: Array<'content' | 'etag'>;

        /**
         * Also return the lines added and removed since your last scrape, as
         * `changes.data.diff`.
         */
        diff?: boolean;

        /**
         * Name for a separate change history. Scrapes are compared only with others that
         * use the same `streamId`.
         */
        streamId?: string;
      }

      /**
       * Query for the `highlights` output. Required with `formats.highlights: true`.
       */
      export interface HighlightsParams {
        /**
         * Question or topic to find relevant passages for.
         */
        query: string;

        /**
         * Maximum combined length of the returned passages, in characters.
         */
        maxCharacters?: number;
      }

      /**
       * Options for the `images` output. Use with `formats.images: true`.
       */
      export interface ImageParams {
        /**
         * `visual` drops duplicate images and keeps the largest copy.
         */
        dedupe?: 'none' | 'visual';

        /**
         * Extra details for each image: `dimensions` adds `width` and `height`,
         * `classification` says what it shows, and `file` adds a hosted `fileUrl`.
         */
        enrich?: Array<'dimensions' | 'classification' | 'file'>;
      }

      /**
       * Schema and instructions for the `json` output. Required with
       * `formats.json: true`.
       */
      export interface JsonParams {
        /**
         * JSON Schema for the object you want back, not an example. Must describe a
         * top-level object, up to 50 KB. Make fields nullable when a page may not state
         * them.
         */
        schema: { [key: string]: unknown };

        /**
         * Extra guidance, such as which facts to prefer.
         */
        instructions?: string;
      }

      /**
       * Options for the `markdown` output. Use with `formats.markdown: true`.
       */
      export interface MarkdownParams {
        /**
         * Include image references in the Markdown (`html-conversion` only).
         */
        includeImages?: boolean;

        /**
         * Keep link URLs in the Markdown (`html-conversion` only).
         */
        includeLinks?: boolean;

        /**
         * How to write base64 images: `placeholder` shortens them, `preserve` keeps them
         * in full. Needs `includeImages` (`html-conversion` only).
         */
        inlineImages?: 'placeholder' | 'preserve';

        /**
         * Where to get the Markdown, in order of preference. `html-conversion` converts
         * the page; `markdown-direct` uses Markdown the site publishes.
         */
        sourcePreference?: Array<'html-conversion' | 'markdown-direct'>;
      }

      /**
       * URL patterns for the `network` output. Required with `formats.network: true`.
       */
      export interface NetworkParams {
        /**
         * Full-URL patterns where `*` matches any characters.
         */
        urls: Array<string>;
      }

      export interface CustomParser {
        /**
         * Output field names mapped to a CSS selector, such as `h1` or `a@href`, or a rule
         * object. Up to 100 fields, nested up to 5 levels.
         */
        rules: { [key: string]: string | CustomParser.UnionMember1 };

        /**
         * Extract fields with custom CSS rules. The default when `type` is omitted.
         */
        type?: 'custom';
      }

      export namespace CustomParser {
        export interface UnionMember1 {
          /**
           * CSS selector to match within the current page or parent rule.
           */
          selector: string;

          /**
           * What to return: `text`, `html`, an attribute such as `@href`, or nested field
           * rules. Defaults to `text`.
           */
          output?: 'text' | 'html' | string | unknown;

          /**
           * Return the first match with `item` or all matches with `list`.
           */
          type?: 'item' | 'list';
        }
      }

      export interface PrebuiltParser {
        /**
         * Prebuilt parser to run. Each one accepts specific URLs and returns its result in
         * `parsed.data`. `emails`, `phone-numbers`, and `links` read the rendered page and
         * respect content filters; the others read their source directly, independently of
         * content filters and other outputs.
         *
         * - `google-maps`: Google Maps place, search, and internal data URLs. Returns
         *   businesses in `data.results`. A search URL returns the places Google lists for
         *   the search, often more than 200 in a large city; search smaller areas with
         *   `/@{lat},{lng},{zoom}z` URLs to reach more. Businesses that hide their address
         *   have `null` address fields. Results use the country set in the URL, or the US
         *   when none is set, and come back with English labels.
         * - `google-maps-reviews`: Google Maps place, search, and `?cid=` URLs, plus
         *   `search.google.com/local/reviews` URLs, so the `google_maps_url` and
         *   `google_reviews_url` fields of `google-maps` results work as input. Returns
         *   the reviews of the place in `data.reviews` (`rating`, `date`, `isoDate`,
         *   `snippet`, `translatedSnippet`, `likes`, `user`, `media`, `response`, `link`,
         *   `id`, `language`, guided ratings in `details`, and `user.isLocalGuide`), plus
         *   the place `featureId`, `cid`, and `sort` in `data`. `sort` and `limit` set the
         *   order and count; `oldest` is exact. An unknown place returns no reviews.
         * - `google-play`: Play Store app details URLs
         *   (`play.google.com/store/apps/details?id=…`). Returns one app in `data`:
         *   details, developer contact, ratings, price, permissions, data safety, the
         *   storefront country the record describes, and `is_available` (whether the app
         *   is offered there). Ratings are counted per storefront, so `rating`,
         *   `rating_count`, and `rating_histogram` are `null` where nobody rated the app.
         *   The language and storefront country set in the URL apply (default English and
         *   the US); without a storefront country, an app not offered in the US is read
         *   from the country of its developer. An app Google Play does not list in the
         *   storefront is read from the GB storefront (the US one when GB was asked for);
         *   with a storefront country set, it comes back under that country with
         *   `is_available` false and no ratings, price or chart rank.
         * - `google-play-reviews`: Same URLs as `google-play`. Returns up to the 200
         *   newest reviews in the language set in the URL, with developer replies, in
         *   `data.reviews`; an app with fewer such reviews returns them all.
         * - `app-store`: App Store app URLs (`apps.apple.com/us/app/…/id…`). Returns one
         *   app in `data`: details, developer, ratings, price, version, and screenshots.
         *   The country in the path sets the storefront (default `us`).
         * - `app-store-reviews`: Same URLs as `app-store`. Returns up to the 500 newest
         *   reviews in `data.reviews`.
         * - `g2-reviews`: G2 product URLs (`g2.com/products/…`), following renamed
         *   products. Returns the 25 most recently published reviews in `data.reviews`
         *   (rating, title, likes, dislikes, `problems_solved`, reviewer role, company
         *   size, and industry), plus `data.product`. Keeps star-rating filters from the
         *   URL (`filters[nps_score][]=1` to `5`) and ignores other filters, sort orders,
         *   and pages.
         * - `instagram-profile`: Public profile URLs (`instagram.com/{username}`). Returns
         *   one profile in `data`: bio, links, follower and post counts, verified and
         *   private flags, and `latest_posts` (up to the 12 posts at the top of the
         *   profile, newest first). Instagram no longer shows signed-out visitors business
         *   details or similar accounts, so `is_business_account`,
         *   `is_professional_account`, `category`, and `business_address` are `null` and
         *   `similar_accounts` is empty. Instagram lists pinned posts first, so posts with
         *   `is_pinned: true` can be older. When Instagram shows only a rounded post count
         *   (such as 32K), `post_count` is that rounded number and `is_post_count_rounded`
         *   is `true`.
         * - `instagram-post`: Post and reel URLs (`/p/…`, `/reel/…`). Returns one post in
         *   `data`: caption, hashtags, mentions, like, comment, and view counts
         *   (`like_count` and `view_count` are `null` when the owner hides them; a reel's
         *   `view_count` is its play count, which Instagram shows signed-out visitors only
         *   for the owner's newest reels, so it is `null` for older ones), media URLs,
         *   tagged users, collaborators, location, and about the top 14 comments in
         *   `data.comments`.
         * - `instagram-feed`: Hashtag and keyword URLs (`/explore/tags/…`, `/popular/…`)
         *   return the top posts; location URLs (`/explore/locations/{id}/…`) return
         *   recent posts. Posts are in `data.posts`; keyword posts carry only the
         *   shortcode, owner, thumbnail, and views, plus the caption when Instagram shows
         *   it. All three Instagram parsers read public data without signing in, so
         *   private accounts return no posts and follower lists are unavailable.
         * - `tiktok-profile`: Public profile URLs (`tiktok.com/@{username}`). Returns one
         *   profile in `data`: nickname, bio, bio link, follower, following, like, and
         *   video counts, verified, private, and business flags, and business category.
         *   Does not list videos.
         * - `tiktok-video`: Video and photo post URLs (`/@{username}/video/{id}`,
         *   `/@{username}/photo/{id}`). Returns one post in `data`: caption, hashtags,
         *   mentions, author, view, like, comment, share, save, and repost counts,
         *   duration, thumbnail, a `video_url` that downloads without cookies,
         *   `image_urls` for photo posts, music, location, and ad, paid-partnership, and
         *   AI-generated flags.
         * - `tiktok-feed`: Profile (`tiktok.com/@{username}`) and hashtag (`/tag/{name}`)
         *   URLs. Returns videos in the `tiktok-video` shape in `data.videos`: up to the
         *   latest 15 from a profile, or up to the top 30 from a hashtag. TikTok sometimes
         *   leaves a few videos out of a page, so fewer can come back.
         * - `tiktok-comments`: Video and photo post URLs. Returns the first 20 comments in
         *   `data.comments`: text, `posted_at`, like and reply counts, whether the author
         *   liked it, and the commenter.
         * - `tiktok-followers`, `tiktok-following`: Profile URLs. Return up to 30 accounts
         *   in `data.users`, in the `tiktok-profile` shape.
         * - `tiktok-user-search`: User search URLs (`/search/user?q={query}`). Returns the
         *   top 10 accounts in `data.users`: `id`, `username`, `nickname`, `biography`,
         *   `avatar_url`, `sec_uid`, `follower_count`, `like_count`, and `is_verified`.
         *   The TikTok parsers accept `tiktok.com`, `www.tiktok.com`, and `m.tiktok.com`
         *   URLs, not short links (`vm.tiktok.com`, `vt.tiktok.com`, `tiktok.com/t/…`).
         * - `reddit-post`: Post URLs (`reddit.com/r/{subreddit}/comments/{id}`,
         *   `reddit.com/comments/{id}`, `redd.it/{id}`). Returns the post in `data.post`:
         *   title, body as Markdown, type (`text`, `link`, `image`, `gallery`, or
         *   `video`), `link_url`, subreddit, author, flairs, score, `upvote_ratio`,
         *   comment and crosspost counts, NSFW, spoiler, locked, stickied, and archived
         *   flags, images (every gallery image in order), and video (an MP4 `url` plus an
         *   `hls_url` that carries the audio). `data.comments` holds the comment tree;
         *   each comment has `id`, `author`, `body` (Markdown), `score`, `posted_at`,
         *   `depth`, `parent_id`, `url`, `is_submitter`, `is_deleted`, and its `replies`.
         *   `limit` caps the total number of comments (default 100), filled shallowest
         *   first so whole conversations are kept, and `data.has_more_comments` says
         *   whether the thread has more. The `sort` in the URL (`best`, `top`, `new`,
         *   `controversial`, `old`, `qa`) orders the comments.
         * - `reddit-search`: Search URLs (`reddit.com/search?q={query}`, or
         *   `reddit.com/r/{subreddit}/search?q={query}` to search one subreddit). With
         *   `type=link` or no `type`, returns posts in the `reddit-post` shape in
         *   `data.posts`, ordered by the `sort` in the URL (`relevance`, `hot`, `top`,
         *   `new`, `comments`) within its `t` time range (`hour`, `day`, `week`, `month`,
         *   `year`, `all`). `type=sr` returns communities in `data.communities` (name,
         *   title, description, sidebar, `subscriber_count`, `created_at`, type, NSFW and
         *   quarantine flags, language, category, icon and banner URLs, and allowed post
         *   types). `type=user` returns accounts in `data.users` (username,
         *   `display_name`, bio, `created_at`, post and comment karma, avatar and banner
         *   URLs, and verified, employee, moderator, premium, and NSFW flags). `limit`
         *   caps the number of results (default 100), in the order Reddit returns them,
         *   and `data.has_more` says whether Reddit has more.
         * - `reddit-subreddit`: Subreddit URLs (`reddit.com/r/{subreddit}`, optionally
         *   followed by `/hot`, `/new`, `/top`, `/rising`, or `/controversial`, with `t`
         *   setting the time range of `top` and `controversial`, default `day`). Returns
         *   `data.subreddit` in the community shape of `reddit-search`, `data.rules`
         *   (`name`, `description`, `applies_to`, `violation_reason`, `created_at`), and
         *   `data.posts` in the `reddit-post` shape, ordered like the tab (default `hot`)
         *   with stickied posts flagged. `r/all` and `r/popular` return posts with `null`
         *   `subreddit` and `rules`. `limit` caps the posts (default 100) and
         *   `data.has_more` says whether Reddit has more. Private and quarantined
         *   subreddits return `WEBSITE_ACCESS_ERROR`.
         * - `reddit-user`: Profile URLs (`reddit.com/user/{username}` or
         *   `reddit.com/u/{username}`, optionally followed by `/overview`, `/submitted`,
         *   or `/comments`, with `sort` set to `new`, `hot`, `top`, or `controversial` and
         *   `t` setting the time range of `top` and `controversial`, default `all`).
         *   Returns `data.user` (`id`, `username`, `display_name`, bio, `created_at`, post
         *   and comment karma, avatar and banner URLs, and verified, suspended, employee,
         *   moderator, premium, and NSFW flags), `data.trophies` (`name`, `description`,
         *   `icon_url`, `granted_at`, `url`), `data.moderated_communities` (`name`,
         *   `title`, `url`, `subscriber_count`, `icon_url`, `is_nsfw`), `data.posts` in
         *   the `reddit-post` shape, and `data.comments`, each with `id`, `author`, `body`
         *   (Markdown), `score`, `posted_at`, `edited_at`, `url`, `subreddit`, `parent_id`
         *   (`null` for a top-level comment), `is_submitter`, `is_stickied`,
         *   `distinguished`, `award_count`, and the post it was left on (`id`, `title`,
         *   `url`, `author`, `is_nsfw`). The overview tab returns both posts and comments;
         *   `submitted` returns `null` comments and `comments` returns `null` posts.
         *   `limit` caps posts and comments together (default 100) and `data.has_more`
         *   says whether Reddit has more. Users who hide their activity return empty
         *   lists, and suspended accounts return their profile with `null` posts and
         *   comments.
         * - `yelp-search`: Yelp search URLs with `find_desc` and `find_loc`; `start` sets
         *   the result offset. Returns up to 20 ranked organic businesses in
         *   `data.businesses`, with `total` and `pagination`.
         * - `yelp-reviews`: Yelp business URLs (`yelp.com/biz/{alias}`); optional `start`
         *   sets the offset. Returns up to 20 of the latest public reviews, always newest
         *   first, in `data.reviews`, with business details and `pagination.next_offset`.
         *   Each review has rating, full text, `updated_at`, and author (`id` from the
         *   reviewer profile URL, `url` linking to that profile, `name`, `location`, and
         *   `review_count`); owner replies and photos are not included. Unsupported sort
         *   and review filters are rejected; tracking parameters are ignored.
         * - `tripadvisor-reviews`: Tripadvisor hotel, restaurant, and attraction review
         *   URLs (`tripadvisor.com/Hotel_Review-g{geo}-d{id}-Reviews-….html`, on any
         *   Tripadvisor country domain); `-or{N}-` in the path sets the offset. Returns 20
         *   reviews in `data.reviews` in the order Tripadvisor shows them, with
         *   `data.location` (`id`, `name`, `type`, `url`, `review_count`) and
         *   `pagination.next_offset`. Each review has `id`, `url`, `title`, full text,
         *   `rating`, `language`, `published_at`, `visit_month`, `helpful_votes`,
         *   `subratings`, `photo_urls`, `owner_response` (`text`, `published_at`,
         *   `author_name`), and `author` (`id`, `username`, `name`, `url`,
         *   `contribution_count`). An unknown location returns no reviews.
         * - `amazon-search`: Amazon search URLs on amazon.com, amazon.ca, amazon.co.uk,
         *   amazon.de, or amazon.co.jp (`amazon.com/s?k={query}`); `page` sets the results
         *   page and the optional `zip` localizes prices, availability, and ads to a
         *   delivery ZIP or postal code in that marketplace. Prices come back in the
         *   marketplace's currency. Returns ranked results in `data.organic` and sponsored
         *   product ads in `data.paid`, each with `pos`, `asin`, `title`, `url`, `price`,
         *   `currency`, `rating`, `reviews_count`, `is_prime`, and `url_image`; paid
         *   results also carry Amazon's `ad_id` and `placement` (such as `sp_atf`, top of
         *   search). `data.ads` lists every other ad unit on the page in page order:
         *   Sponsored Brands banners, Sponsored Brands videos, sponsored product
         *   carousels, and display ads, each with `pos`, `type`, `placement`, `brand`,
         *   `headline`, `campaign_id`, `ad_id`, `advertiser_id`, `video_url`, and the
         *   advertised `products` in the result shape. Also returns `delivery_zip`,
         *   `ads_rendered` (`false` when the page came back without any ads; such pages
         *   are not billed), and `html` (the localized raw page).
         * - `amazon-product`: Amazon product URLs on amazon.com, amazon.ca, amazon.co.uk,
         *   amazon.de, or amazon.co.jp (`amazon.com/dp/{ASIN}`); the optional `zip`
         *   localizes price, availability, and delivery to a delivery ZIP or postal code
         *   in that marketplace. Add `keywords` to the URL
         *   (`amazon.com/dp/{ASIN}?keywords=fish+oil`) to request the page as opened from
         *   a search for that keyword; in a batch, each URL can carry its own. Amazon
         *   often serves the page without its sponsored product carousels; set
         *   `includeAds` to `true` to retry for them. Returns `asin`, `title`, `brand`,
         *   `price`, `price_regular`, `currency`, `availability`, `in_stock`, `rating`,
         *   `reviews_count`, `seller`, `ships_from`, `delivery` (each with `date`,
         *   `price`, and `condition`), `delivery_zip`, `category`, `bullet_points`,
         *   `images`, `ads_rendered` (`false` when the returned page has no sponsored
         *   product carousels; such pages are still billed), and the desktop product page
         *   as `html`, whose sponsored carousels can come from a second request for the
         *   same product when `includeAds` is `true`. The page can omit the reviews
         *   section and A+ content (use `amazon-reviews` for reviews).
         * - `amazon-pricing`: every seller offer for an Amazon product URL on amazon.com,
         *   amazon.ca, amazon.co.uk, or amazon.de (`amazon.com/dp/{ASIN}`), read from
         *   Amazon's all-offers panel; the optional `zip` localizes the Buy Box winner and
         *   delivery to a delivery ZIP or postal code in that marketplace. Prices come
         *   back in the marketplace's currency. Returns `asin`, `title`, `rating`,
         *   `reviews_count`, `url_image`, and `offers`, each with `buybox`, `price`,
         *   `currency`, `condition`, `seller`, `seller_id`, `fulfilled_by_amazon`,
         *   `ships_from`, `seller_rating`, `seller_ratings_count`,
         *   `seller_positive_percent`, and `delivery` (each with `date` and `price`).
         * - `amazon-bestsellers`: Amazon Best Sellers and New Releases category URLs on
         *   amazon.com, amazon.ca, amazon.co.uk, or amazon.de
         *   (`amazon.com/gp/bestsellers/{category}`,
         *   `amazon.com/gp/new-releases/{category}`, or `.../zgbs/{category}/{node}`);
         *   `?pg=2` reads ranks 51 to 100, and the optional `zip` localizes prices to a
         *   delivery ZIP or postal code in that marketplace. Prices come back in the
         *   marketplace's currency. Returns `category`, `page`, and the page's 50 ranked
         *   `results`, each with `pos`, `asin`, `title`, `url`, `price`, `currency`,
         *   `rating`, `reviews_count`, and `url_image`.
         * - `amazon-seller`: Amazon seller profile URLs on amazon.com, amazon.ca,
         *   amazon.co.uk, or amazon.de (`amazon.com/sp?seller={seller ID}`, or the
         *   `/gp/aag/main?seller=` links offers point to). Returns `seller_id`, `name`,
         *   `logo`, `storefront_url`, `rating`, `positive_percent`, `ratings_count` (last
         *   12 months), `ratings_breakdown` (rating counts by star for `last_30_days`,
         *   `last_90_days`, `last_12_months`, and `lifetime`), `about`, `business_name`,
         *   `business_address`, `phone`, and `recent_feedback`, each with `rating`,
         *   `text`, `author`, and `date`.
         * - `amazon-reviews`: Amazon product URLs on amazon.com, amazon.ca, amazon.co.uk,
         *   or amazon.de (`amazon.com/dp/{ASIN}`); the summary and aspects come in the
         *   language of that marketplace. Returns `asin`, `url`, `rating`,
         *   `reviews_count`, `rating_distribution` (percent of ratings for `five_star`
         *   through `one_star`), `summary` (the "Customers say" overview), and `aspects`,
         *   each with `name`, `sentiment`, `summary`, `mentions`, `sentiment_mentions`,
         *   and `excerpts` (review quotes with `review_id` and `text`).
         * - `poshmark-listing`: Poshmark listing URLs on poshmark.com or poshmark.ca
         *   (`poshmark.com/listing/{slug}-{listing ID}`). Returns `id`, `url`, `title`,
         *   `description`, `brand`, `department`, `category`, `subcategories`, `size`,
         *   `size_system`, `condition` (Poshmark's code, such as `nwt` or `ug`) and
         *   `condition_label`, `colors`, `style_tags`, `currency`, `price` (the current
         *   asking price, which for sold listings is the last asking price, not an
         *   accepted offer), `original_price`, `first_listed_price`, `price_drop_percent`,
         *   `status` (`available`, `sold_out`, or `not_for_sale`), `status_changed_at`,
         *   `sold_at`, `is_multi_item`, `quantity_available`, `quantity_sold`,
         *   `like_count`, `comment_count`, `share_count`, `has_offer`, `created_at`,
         *   `first_published_at`, `updated_at`, `images`, and `seller` (`username`,
         *   `display_handle`).
         * - `poshmark-search`: Poshmark search URLs on poshmark.com or poshmark.ca
         *   (`poshmark.com/search?query={terms}`). Reads `query`, `availability`
         *   (`available` or `sold_out`), `sort_by` (such as `added_desc`, `price_asc`, or
         *   `price_desc`), and `brand`; other filters are ignored. Returns `query`,
         *   `total_count`, up to 48 `listings` with the same fields as `poshmark-listing`
         *   except `price_drop_percent`, and `next_page_url` for the next page.
         * - `shopgoodwill-item`: ShopGoodwill item URLs
         *   (`shopgoodwill.com/item/{item ID}`), open or ended. Returns `id`, `url`,
         *   `title`, `description_html`, `category_id`, `category_path`, `seller` (`id`,
         *   `name`, `city`, `state`), `status` (`active`, `sold`, or `ended_unsold`),
         *   `is_auction`, `current_price`, `sold_price` (the winning bid or Buy Now price,
         *   `null` unless sold), `starting_price`, `buy_now_price`, `minimum_bid`,
         *   `bid_increment`, `bid_count`, `has_reserve`, `is_reserve_met`, `quantity`,
         *   `start_time` and `end_time` (Pacific time without an offset), `shipping_price`
         *   (`null` when ShopGoodwill quotes shipping from the buyer's ZIP code at
         *   checkout, or for pickup-only items), `handling_price`, `is_pickup_only`,
         *   `images`, and `bids` (`amount`, `time`, `is_buy_now`, `is_winning`; bidder
         *   names are left out).
         * - `shopgoodwill-search`: ShopGoodwill search URLs as the site builds them
         *   (`shopgoodwill.com/categories/listing?st={terms}`), with the same query keys,
         *   for example `sca=true` and `cadb={days}` for auctions closed in the last days,
         *   `col` and `desc` for sorting, `p` and `ps` for paging. Returns `total_count`,
         *   `page`, up to `ps` (default 40) `items` with `id`, `url`, `title`, `category`,
         *   `category_path`, `current_price`, `buy_now_price`, `bid_count`, `has_ended`,
         *   `start_time`, `end_time`, `shipping_price` (`null` when quoted at checkout;
         *   pickup-only items can show a nominal price), `image`, and `seller_id`, and
         *   `next_page_url`. Whether a closed auction sold is only in `shopgoodwill-item`.
         * - `goat-product`: GOAT product URLs (`goat.com/sneakers/{slug}` or
         *   `goat.com/apparel/{slug}`, optionally with a locale such as `/en-us/`).
         *   Returns `id`, `slug`, `url`, `name`, `brand`, `sku`, `colorway`, `color`,
         *   `nickname`, `designer`, `silhouette`, `gender`, `category`, `product_type`,
         *   `taxonomy`, `retail_price`, `release_date`, `story`, `size_unit`, `status`,
         *   `images`, `currency` (`USD`), and `offers`, one per size, shoe condition
         *   (`new_no_defects`, `new_with_defects`, or `used`) and box condition, each with
         *   `size`, `shoe_condition`, `box_condition`, `lowest_price`,
         *   `instant_ship_lowest_price`, `last_sold_price`, and `stock_status`. Prices are
         *   US prices in dollars, `null` when there is none.
         * - `goat-search`: GOAT search URLs (`goat.com/search?query={terms}`, optionally
         *   with `page`). Returns `query`, `total_count`, `page`, up to 48 `products` with
         *   `id`, `slug`, `url`, `title`, `brand`, `image`, `retail_price`,
         *   `lowest_price`, `instant_ship_lowest_price`, `is_under_retail`, `in_stock`,
         *   `release_date`, `category`, `product_type`, `silhouette`, and `gender`, and
         *   `next_page_url`.
         * - `stockx-product`: StockX product URLs (`stockx.com/{slug}`, optionally with a
         *   locale such as `/en-gb/`). Returns `id`, `slug`, `url`, `title`, `brand`,
         *   `model`, `category`, `gender`, `condition`, `style_id`, `colorway`,
         *   `retail_price`, `release_date`, `description`, `image`, `images_360`,
         *   `currency` (`USD`), `market` for the whole product and `variants` for each
         *   size (`id`, `size`), each with `lowest_ask`, `highest_bid`, `ask_count`,
         *   `bid_count`, `last_sale`, and `last_sale_change_percent`, and `recent_sales`,
         *   the last 50 sales with `amount`, `size`, `sold_at`, and `order_type`. Prices
         *   are US market prices in dollars.
         * - `stockx-search`: StockX search URLs (`stockx.com/search?s={terms}`, optionally
         *   with `page`). Returns `query`, `total_count` (StockX stops at 1,000), `page`,
         *   up to 40 `products` with `id`, `slug`, `url`, `title`, `brand`, `category`,
         *   `image`, `release_date`, `lowest_ask`, `highest_bid`, `last_sale`,
         *   `sales_last_72_hours`, `sales_last_90_days`, `annual_average_price`,
         *   `annual_volatility`, and `annual_price_premium`, and `next_page_url`.
         * - `farfetch-product`: Farfetch product URLs
         *   (`farfetch.com/shopping/{department}/{slug}-item-{product ID}.aspx`,
         *   optionally with a locale such as `/uk/`). Returns `id`, `url`, `status`
         *   (`online`, or `offline` or `obsolete` for products Farfetch no longer sells,
         *   which come back with no other data), `brand`, `name`, `gender`, `images`,
         *   `currency` (`USD`), `lowest_price` (the lowest in-stock price, `null` when
         *   sold out), and `offers`, one per in-stock size, each with `size`,
         *   `full_price`, `final_price`, `price_type` (`FULL` or `SALE`), `quantity`,
         *   `merchant` (`id`, `name`), and `stock_type` (`INTERNATIONAL` or `LOCAL`).
         *   Prices are US prices in dollars whatever the URL's locale.
         * - `farfetch-search`: Farfetch search URLs
         *   (`farfetch.com/shopping/{women, men or kids}/search/items.aspx?q={terms}`,
         *   optionally with `page`); other filters and sorting are ignored. Returns
         *   `query`, `department`, `total_count`, `page`, up to 90 `products` with `id`,
         *   `url`, `brand`, `name`, `image`, `currency`, `full_price`, `final_price`,
         *   `price_type`, and `stock_quantity`, and `next_page_url`.
         * - `ebay-listing`: eBay item URLs (`ebay.com/itm/{item ID}`, on an
         *   English-language eBay site: com, co.uk, com.au, ca, ie, com.sg, com.my, com.hk
         *   or ph; optionally with `?var={variation ID}`). Returns one listing in `data`,
         *   read from the item page and the seller description: `external_id`,
         *   `listing_type` (`active`, `sold`, or `ended`), `ended_reason` (`sold`,
         *   `ended_unsold`, or `out_of_stock`), `buying_format` (`auction`, `best_offer`,
         *   or `fixed_price`), best-offer flags, `price_native` and `currency` in the
         *   listing currency (`price_converted_native` when eBay converts it), list price
         *   and discount, bid count, reserve, auction end, `ended_at` and `sold_at`,
         *   shipping cost, service, item location and import charges, quantity sold and
         *   available, watchers, views, and carts in `demand`, `title`, `subtitle`,
         *   `description` (plain text, up to 8,000 characters), `brand`, condition
         *   (`condition_raw`, `condition_id`, `condition_notes`), Authenticity Guarantee
         *   and Top Rated Plus flags, returns, product rating, category id and path,
         *   `identifiers` and `specs` from the item specifics, variations with
         *   per-variation price and stock, `seller` (handle, store, feedback, member
         *   since, items sold), and up to 24 photos in `image_urls` and `media`. Fields
         *   eBay does not show for a listing are `null` or empty.
         * - `ebay-search`: eBay search URLs (`ebay.com/sch/i.html?_nkw={terms}`, on the
         *   same eBay sites as `ebay-listing`), with the filters, sort, page size (`_ipg`)
         *   and page (`_pgn`) set in the URL. Returns `query_context` (`query`,
         *   `effective_query`, `query_rewritten`, `category_id`, `applied_filters`,
         *   `pagination` with `total_results_est` and `next_page_url`, and `facets`:
         *   categories, conditions and brands with counts, and price buckets) and `items`,
         *   the results matching the whole query in page order, in the `ebay-listing`
         *   shape plus `serp_position`, `is_sponsored`, and `extensions` (the badge
         *   strings on the result card). Fields a result card does not show are `null` or
         *   empty. eBay sends searches for sold or completed listings (`LH_Sold=1` or
         *   `LH_Complete=1`) to its sign-in page; those return `WEBSITE_BLOCKED`, while a
         *   search with no results returns empty `items`.
         * - `emails`: Any page. Returns its email addresses in `data.emails`
         *   (`[{ email }]`), read from `mailto:` links, Cloudflare-protected addresses,
         *   and visible text.
         * - `phone-numbers`: Any page. Returns its valid phone numbers in E.164 format in
         *   `data.phone_numbers` (`[{ phone }]`), read from `tel:` links and visible text.
         *   Numbers without a country code are read for the country of the site TLD (US by
         *   default).
         * - `links`: Any page. Returns its unique HTTP and HTTPS links as absolute URLs in
         *   `data.links` (`[{ url, text }]`). `text` falls back to `aria-label` or image
         *   alt text and is `null` when a link has none.
         */
        parser:
          | 'google-maps'
          | 'google-maps-reviews'
          | 'google-play'
          | 'google-play-reviews'
          | 'app-store'
          | 'app-store-reviews'
          | 'g2-reviews'
          | 'instagram-profile'
          | 'instagram-post'
          | 'instagram-feed'
          | 'tiktok-profile'
          | 'tiktok-video'
          | 'tiktok-feed'
          | 'tiktok-comments'
          | 'tiktok-followers'
          | 'tiktok-following'
          | 'tiktok-user-search'
          | 'reddit-post'
          | 'reddit-search'
          | 'reddit-subreddit'
          | 'reddit-user'
          | 'yelp-search'
          | 'yelp-reviews'
          | 'tripadvisor-reviews'
          | 'amazon-search'
          | 'amazon-product'
          | 'amazon-pricing'
          | 'amazon-bestsellers'
          | 'amazon-seller'
          | 'amazon-reviews'
          | 'poshmark-listing'
          | 'poshmark-search'
          | 'shopgoodwill-item'
          | 'shopgoodwill-search'
          | 'goat-product'
          | 'goat-search'
          | 'stockx-product'
          | 'stockx-search'
          | 'farfetch-product'
          | 'farfetch-search'
          | 'ebay-listing'
          | 'ebay-search'
          | 'emails'
          | 'phone-numbers'
          | 'links';

        /**
         * Use a prebuilt parser instead of custom rules.
         */
        type: 'prebuilt';

        /**
         * Set to `true` to retry `amazon-product` pages that come back without sponsored
         * product carousels, which can add up to 40 seconds. Defaults to `false`. Only
         * this parser accepts it.
         */
        includeAds?: boolean;

        /**
         * Maximum number of reviews, comments, or posts to return. Defaults to 100. Works
         * with `google-maps-reviews` and the Reddit parsers.
         */
        limit?: number;

        /**
         * Order of reviews for `google-maps-reviews`: `newest` (default), `oldest`,
         * `relevant`, `highest`, or `lowest`. Only this parser accepts it.
         */
        sort?: 'newest' | 'oldest' | 'relevant' | 'highest' | 'lowest';

        /**
         * Delivery ZIP or postal code that `amazon-search`, `amazon-product`,
         * `amazon-pricing`, and `amazon-bestsellers` localize prices, availability,
         * delivery, offers, and ads to, in the format of the URL's marketplace (for
         * example `10001`, `M5V 2T6`, `SW1A 1AA`, or `10115`). Without it, amazon.com
         * picks a location from the exit IP and the other marketplaces deliver to their
         * capital (`M5V 2T6`, `EC1A 1BB`, `10115`). Only these parsers accept it.
         */
        zip?: string;
      }

      /**
       * Options for the `product` output. Use with `formats.product: true`.
       */
      export interface ProductParams {
        /**
         * Drop duplicate product images and keep the largest copy.
         */
        dedupeImages?: boolean;

        /**
         * @deprecated Ignored. The AI fallback runs automatically.
         */
        useAIFallback?: boolean;
      }

      /**
       * Options for the `screenshot` output. Use with `formats.screenshot: true`.
       */
      export interface ScreenshotParams {
        /**
         * What to capture: `viewport`, `fullPage`, one element, or a rectangle. Up to 40
         * megapixels.
         */
        area?: 'viewport' | 'fullPage' | ScreenshotParams.Element | ScreenshotParams.Rectangle;

        /**
         * Image format for the screenshot.
         */
        format?: 'png' | 'jpeg' | 'webp';
      }

      export namespace ScreenshotParams {
        export interface Element {
          /**
           * CSS selector matching exactly one visible element.
           */
          selector: string;
        }

        /**
         * Rectangle to capture, in pixels from the document origin.
         */
        export interface Rectangle {
          /**
           * Height of the capture in pixels.
           */
          height: number;

          /**
           * Width of the capture in pixels.
           */
          width: number;

          /**
           * Left edge of the capture, in pixels from the document origin.
           */
          x: number;

          /**
           * Top edge of the capture, in pixels from the document origin.
           */
          y: number;
        }
      }

      /**
       * Browser and content settings for every output.
       */
      export interface SharedParams {
        /**
         * Browser steps to run, in order, before capture. Requires pay as you go or a
         * subscription. Skips the cache. On synchronous scrapes, returning requested HTML,
         * a screenshot, or both after a failed or skipped step incurs a single 2-credit
         * base charge. Normal burst pricing and exemptions apply.
         */
        actions?: Array<
          SharedParams.Perform | SharedParams.Scroll | SharedParams.Wait | SharedParams.WaitFor
        >;

        /**
         * Country to scrape from, as an ISO 3166-1 alpha-2 code such as `US`.
         */
        country?: string;

        /**
         * Your own HTTP proxy. The page is fetched only through it, uncached. Can't be
         * combined with `country`, `profile`, `productParams.dedupeImages`, or prebuilt
         * parsers other than `emails`, `phone-numbers`, and `links`.
         */
        customProxy?: SharedParams.CustomProxy;

        /**
         * Accept cookie banners before actions and capture.
         */
        dismissCookies?: boolean;

        /**
         * Close other popups before actions and capture.
         */
        dismissPopups?: boolean;

        /**
         * Remove elements matching these CSS selectors. Overrides `includeSelectors`.
         */
        excludeSelectors?: Array<string>;

        /**
         * HTTP headers to send to the site. Skips the cache.
         */
        headers?: { [key: string]: string };

        /**
         * Which iframes to include in HTML and text outputs. `auto` includes the ones that
         * hold page content and skips ads and widgets. `true` includes every iframe;
         * `false` includes none.
         */
        includeFrames?: boolean | 'auto';

        /**
         * Keep only elements matching these CSS selectors.
         */
        includeSelectors?: Array<string>;

        /**
         * Keep only the main content, without navigation, headers, footers, or sidebars.
         * Does not affect `screenshot`, `bytes`, or `product`.
         */
        mainContentOnly?: boolean;

        /**
         * Options for parsing documents such as PDFs.
         */
        parsers?: SharedParams.Parsers;

        /**
         * Scrape as a signed-in user. Create a profile with `type: "new"` and your
         * credentials, then reuse it with `type: "existing"`. Requires an HTTPS URL and
         * either pay as you go or a subscription. Can't be combined with ZDR, custom
         * headers, `formats.bytes`, or prebuilt parsers other than `emails`,
         * `phone-numbers`, and `links`.
         */
        profile?: SharedParams.Existing | SharedParams.New;

        /**
         * Let CSS animations finish before capture. Defaults to `true` for screenshots.
         */
        settleAnimations?: boolean;

        /**
         * View the page in light or dark mode.
         */
        theme?: 'light' | 'dark';

        /**
         * Browser window size in pixels. Defaults to 1920 × 1080. If you set only one
         * side, `width` defaults to 1440 and `height` to 900.
         */
        viewport?: SharedParams.Viewport;

        /**
         * Time to wait before capture, in milliseconds, or a CSS selector to wait for.
         * Defaults to 500 ms, or 2000 ms when `includeFrames` is `true` or the URL ends in
         * `.xml`.
         */
        waitFor?: number | string;
      }

      export namespace SharedParams {
        export interface Perform {
          /**
           * One browser instruction, such as clicking a button or entering text.
           */
          action: string;

          /**
           * Follow a plain-language instruction.
           */
          type: 'perform';
        }

        export interface Scroll {
          /**
           * Scroll the page or a container.
           */
          type: 'scroll';

          /**
           * Distance per scroll step: a number of pixels, one `viewport`, or `max` to reach
           * the end.
           */
          amount?: number | 'viewport' | 'max';

          /**
           * Direction to scroll.
           */
          direction?: 'down' | 'up' | 'left' | 'right';

          /**
           * Maximum number of scroll steps for this action.
           */
          maxScrolls?: number;

          /**
           * CSS selector of the container to scroll. Omit to scroll the page.
           */
          selector?: string;
        }

        export interface Wait {
          /**
           * How long to pause before the next action, in milliseconds.
           */
          milliseconds: number;

          /**
           * Pause for a fixed time.
           */
          type: 'wait';
        }

        export interface WaitFor {
          /**
           * CSS selector to wait for before continuing.
           */
          selector: string;

          /**
           * Wait for an element matching `selector`.
           */
          type: 'waitFor';
        }

        /**
         * Your own HTTP proxy. The page is fetched only through it, uncached. Can't be
         * combined with `country`, `profile`, `productParams.dedupeImages`, or prebuilt
         * parsers other than `emails`, `phone-numbers`, and `links`.
         */
        export interface CustomProxy {
          /**
           * Public hostname or IPv4 address of the proxy, without protocol or port.
           */
          host: string;

          /**
           * Port the proxy listens on, from 1 to 65535.
           */
          port: number;

          /**
           * Password for proxy authentication, if it needs one.
           */
          password?: string;

          /**
           * Username for proxy authentication, if it needs one.
           */
          username?: string;
        }

        /**
         * Options for parsing documents such as PDFs.
         */
        export interface Parsers {
          /**
           * Page range, OCR, and page markers for PDFs.
           */
          pdf?: Parsers.Pdf;
        }

        export namespace Parsers {
          /**
           * Page range, OCR, and page markers for PDFs.
           */
          export interface Pdf {
            /**
             * Last page to parse. Defaults to the end of the document.
             */
            endPage?: number;

            /**
             * Start each PDF page with a `<!-- page N -->` marker, where `N` is the original
             * page number. Skips the cache.
             */
            includeNumberedPages?: boolean;

            /**
             * `auto` reads scanned pages with OCR. Adds 1 credit per page read.
             */
            ocr?: 'off' | 'auto';

            /**
             * First page to parse, starting at 1.
             */
            startPage?: number;
          }
        }

        export interface Existing {
          /**
           * ID of the browser profile, from `profile.id` in an earlier scrape response.
           */
          profileId: string;

          /**
           * Reuse a saved browser profile.
           */
          type: 'existing';
        }

        export interface New {
          /**
           * Username or email address for the website.
           */
          identifier: string;

          /**
           * Password for the website. Used to sign in and never stored.
           */
          password: string;

          /**
           * Sign in and save a new browser profile.
           */
          type: 'new';

          /**
           * Label for the profile, shown by `GET /org/browser/profiles`.
           */
          description?: string;
        }

        /**
         * Browser window size in pixels. Defaults to 1920 × 1080. If you set only one
         * side, `width` defaults to 1440 and `height` to 900.
         */
        export interface Viewport {
          /**
           * Browser viewport height in pixels.
           */
          height?: number;

          /**
           * Browser viewport width in pixels.
           */
          width?: number;
        }
      }

      /**
       * Time limit for each page, with the same behavior and defaults as in
       * `POST /web/scrape`.
       */
      export interface TimeoutOpts {
        /**
         * Time limit in milliseconds.
         */
        milliseconds: number;

        /**
         * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
         * in time. `return-partial` requires at least 5000 ms. On `POST /web/scrape`, a
         * single late output fails with `REQUEST_TIMEOUT` inside a 200 response either
         * way.
         */
        behavior?: 'fail' | 'return-partial';
      }
    }

    /**
     * @deprecated Scrape the listed pages as Markdown.
     */
    export interface Markdown {
      /**
       * Return page content as Markdown.
       */
      format: 'markdown';

      /**
       * Pages to scrape, up to 100,000.
       */
      urls: Array<Markdown.URL>;

      /**
       * Options for Markdown output.
       */
      options?: Markdown.Options;
    }

    export namespace Markdown {
      /**
       * A page to scrape, with optional `itemId` and `meta` to match it to its result.
       */
      export interface URL {
        /**
         * URL of the page.
         */
        url: string;

        /**
         * Your ID for this page, returned with its result. The same URL can use different
         * IDs.
         */
        itemId?: string;

        /**
         * Custom JSON returned unchanged with this page's result.
         */
        meta?: { [key: string]: unknown };
      }

      /**
       * Options for Markdown output.
       */
      export interface Options {
        /**
         * Country to fetch from, as an ISO 3166-1 alpha-2 code.
         */
        country?:
          | 'ad'
          | 'ae'
          | 'af'
          | 'ag'
          | 'ai'
          | 'al'
          | 'am'
          | 'ao'
          | 'ar'
          | 'at'
          | 'au'
          | 'aw'
          | 'az'
          | 'ba'
          | 'bb'
          | 'bd'
          | 'be'
          | 'bf'
          | 'bg'
          | 'bh'
          | 'bi'
          | 'bj'
          | 'bm'
          | 'bn'
          | 'bo'
          | 'bq'
          | 'br'
          | 'bs'
          | 'bw'
          | 'by'
          | 'bz'
          | 'ca'
          | 'cd'
          | 'cf'
          | 'cg'
          | 'ch'
          | 'ci'
          | 'cl'
          | 'cm'
          | 'cn'
          | 'co'
          | 'cr'
          | 'cv'
          | 'cw'
          | 'cy'
          | 'cz'
          | 'de'
          | 'dj'
          | 'dk'
          | 'dm'
          | 'do'
          | 'dz'
          | 'ec'
          | 'ee'
          | 'eg'
          | 'es'
          | 'et'
          | 'fi'
          | 'fj'
          | 'fr'
          | 'ga'
          | 'gb'
          | 'gd'
          | 'ge'
          | 'gf'
          | 'gg'
          | 'gh'
          | 'gm'
          | 'gn'
          | 'gp'
          | 'gq'
          | 'gr'
          | 'gt'
          | 'gu'
          | 'gw'
          | 'gy'
          | 'hk'
          | 'hn'
          | 'hr'
          | 'ht'
          | 'hu'
          | 'id'
          | 'ie'
          | 'il'
          | 'im'
          | 'in'
          | 'iq'
          | 'ir'
          | 'is'
          | 'it'
          | 'je'
          | 'jm'
          | 'jo'
          | 'jp'
          | 'ke'
          | 'kg'
          | 'kh'
          | 'kn'
          | 'kr'
          | 'kw'
          | 'ky'
          | 'kz'
          | 'la'
          | 'lb'
          | 'lc'
          | 'lk'
          | 'lr'
          | 'ls'
          | 'lt'
          | 'lu'
          | 'lv'
          | 'ly'
          | 'ma'
          | 'mc'
          | 'md'
          | 'me'
          | 'mf'
          | 'mg'
          | 'mk'
          | 'ml'
          | 'mm'
          | 'mn'
          | 'mo'
          | 'mq'
          | 'mr'
          | 'mt'
          | 'mu'
          | 'mv'
          | 'mw'
          | 'mx'
          | 'my'
          | 'mz'
          | 'na'
          | 'nc'
          | 'ne'
          | 'ng'
          | 'ni'
          | 'nl'
          | 'no'
          | 'np'
          | 'nz'
          | 'om'
          | 'pa'
          | 'pe'
          | 'pf'
          | 'pg'
          | 'ph'
          | 'pk'
          | 'pl'
          | 'pr'
          | 'ps'
          | 'pt'
          | 'py'
          | 'qa'
          | 're'
          | 'ro'
          | 'rs'
          | 'ru'
          | 'rw'
          | 'sa'
          | 'sc'
          | 'sd'
          | 'se'
          | 'sg'
          | 'si'
          | 'sk'
          | 'sl'
          | 'sm'
          | 'sn'
          | 'so'
          | 'sr'
          | 'ss'
          | 'st'
          | 'sv'
          | 'sx'
          | 'sy'
          | 'sz'
          | 'tc'
          | 'td'
          | 'tg'
          | 'th'
          | 'tj'
          | 'tl'
          | 'tm'
          | 'tn'
          | 'tr'
          | 'tt'
          | 'tw'
          | 'tz'
          | 'ua'
          | 'ug'
          | 'us'
          | 'uy'
          | 'uz'
          | 'vc'
          | 've'
          | 'vg'
          | 'vi'
          | 'vn'
          | 'ye'
          | 'yt'
          | 'za'
          | 'zm'
          | 'zw';

        /**
         * Remove elements matching these CSS selectors. Applied after `includeSelectors`,
         * so an element matching both is removed.
         */
        excludeSelectors?: Array<string> | null;

        /**
         * Also return each page's HTML in `html`.
         */
        includeHTML?: boolean;

        /**
         * Include image references in the Markdown (`html-conversion` only).
         */
        includeImages?: boolean;

        /**
         * Include links in the Markdown (`html-conversion` only).
         */
        includeLinks?: boolean;

        /**
         * Keep only elements matching these CSS selectors. Filtered pages ignore
         * `maxAgeMs`.
         */
        includeSelectors?: Array<string> | null;

        /**
         * Maximum cache age in milliseconds. Defaults to 3 days (259200000 ms). Maximum: 1
         * year (31536000000 ms). `0` fetches fresh.
         */
        maxAgeMs?: number | null;

        /**
         * Whether to parse PDFs and which pages to read.
         */
        pdf?: Options.Pdf;

        /**
         * Wait for CSS animations to finish before extracting, on browser-rendered pages.
         */
        settleAnimations?: boolean;

        /**
         * Shorten inline base64 image data (`html-conversion` only).
         */
        shortenBase64Images?: boolean;

        /**
         * Where to get the Markdown, in order of preference. `html-conversion` converts
         * the page; `markdown-direct` uses Markdown the site publishes.
         */
        sourcePreference?: Array<'html-conversion' | 'markdown-direct'>;

        /**
         * Return the main content without navigation or footers.
         */
        useMainContentOnly?: boolean;

        /**
         * How long to wait after initial page load, in milliseconds. `0` waits 500 ms.
         */
        waitForMs?: number;
      }

      export namespace Options {
        /**
         * Whether to parse PDFs and which pages to read.
         */
        export interface Pdf {
          /**
           * Last page to parse. Defaults to the end of the document.
           */
          end?: number;

          /**
           * Read scanned PDF pages with OCR. Pages that already have text are kept as is.
           */
          ocr?: boolean;

          /**
           * Parse PDF URLs. When false, PDFs fail with `PDF_SKIPPED`.
           */
          shouldParse?: boolean;

          /**
           * First page to parse, starting at 1.
           */
          start?: number;
        }
      }
    }

    /**
     * @deprecated Scrape the listed pages as HTML.
     */
    export interface HTML {
      /**
       * Return page content as HTML.
       */
      format: 'html';

      /**
       * Pages to scrape, up to 100,000.
       */
      urls: Array<HTML.URL>;

      /**
       * Options for HTML output.
       */
      options?: HTML.Options;
    }

    export namespace HTML {
      /**
       * A page to scrape, with optional `itemId` and `meta` to match it to its result.
       */
      export interface URL {
        /**
         * URL of the page.
         */
        url: string;

        /**
         * Your ID for this page, returned with its result. The same URL can use different
         * IDs.
         */
        itemId?: string;

        /**
         * Custom JSON returned unchanged with this page's result.
         */
        meta?: { [key: string]: unknown };
      }

      /**
       * Options for HTML output.
       */
      export interface Options {
        /**
         * Country to fetch from, as an ISO 3166-1 alpha-2 code.
         */
        country?:
          | 'ad'
          | 'ae'
          | 'af'
          | 'ag'
          | 'ai'
          | 'al'
          | 'am'
          | 'ao'
          | 'ar'
          | 'at'
          | 'au'
          | 'aw'
          | 'az'
          | 'ba'
          | 'bb'
          | 'bd'
          | 'be'
          | 'bf'
          | 'bg'
          | 'bh'
          | 'bi'
          | 'bj'
          | 'bm'
          | 'bn'
          | 'bo'
          | 'bq'
          | 'br'
          | 'bs'
          | 'bw'
          | 'by'
          | 'bz'
          | 'ca'
          | 'cd'
          | 'cf'
          | 'cg'
          | 'ch'
          | 'ci'
          | 'cl'
          | 'cm'
          | 'cn'
          | 'co'
          | 'cr'
          | 'cv'
          | 'cw'
          | 'cy'
          | 'cz'
          | 'de'
          | 'dj'
          | 'dk'
          | 'dm'
          | 'do'
          | 'dz'
          | 'ec'
          | 'ee'
          | 'eg'
          | 'es'
          | 'et'
          | 'fi'
          | 'fj'
          | 'fr'
          | 'ga'
          | 'gb'
          | 'gd'
          | 'ge'
          | 'gf'
          | 'gg'
          | 'gh'
          | 'gm'
          | 'gn'
          | 'gp'
          | 'gq'
          | 'gr'
          | 'gt'
          | 'gu'
          | 'gw'
          | 'gy'
          | 'hk'
          | 'hn'
          | 'hr'
          | 'ht'
          | 'hu'
          | 'id'
          | 'ie'
          | 'il'
          | 'im'
          | 'in'
          | 'iq'
          | 'ir'
          | 'is'
          | 'it'
          | 'je'
          | 'jm'
          | 'jo'
          | 'jp'
          | 'ke'
          | 'kg'
          | 'kh'
          | 'kn'
          | 'kr'
          | 'kw'
          | 'ky'
          | 'kz'
          | 'la'
          | 'lb'
          | 'lc'
          | 'lk'
          | 'lr'
          | 'ls'
          | 'lt'
          | 'lu'
          | 'lv'
          | 'ly'
          | 'ma'
          | 'mc'
          | 'md'
          | 'me'
          | 'mf'
          | 'mg'
          | 'mk'
          | 'ml'
          | 'mm'
          | 'mn'
          | 'mo'
          | 'mq'
          | 'mr'
          | 'mt'
          | 'mu'
          | 'mv'
          | 'mw'
          | 'mx'
          | 'my'
          | 'mz'
          | 'na'
          | 'nc'
          | 'ne'
          | 'ng'
          | 'ni'
          | 'nl'
          | 'no'
          | 'np'
          | 'nz'
          | 'om'
          | 'pa'
          | 'pe'
          | 'pf'
          | 'pg'
          | 'ph'
          | 'pk'
          | 'pl'
          | 'pr'
          | 'ps'
          | 'pt'
          | 'py'
          | 'qa'
          | 're'
          | 'ro'
          | 'rs'
          | 'ru'
          | 'rw'
          | 'sa'
          | 'sc'
          | 'sd'
          | 'se'
          | 'sg'
          | 'si'
          | 'sk'
          | 'sl'
          | 'sm'
          | 'sn'
          | 'so'
          | 'sr'
          | 'ss'
          | 'st'
          | 'sv'
          | 'sx'
          | 'sy'
          | 'sz'
          | 'tc'
          | 'td'
          | 'tg'
          | 'th'
          | 'tj'
          | 'tl'
          | 'tm'
          | 'tn'
          | 'tr'
          | 'tt'
          | 'tw'
          | 'tz'
          | 'ua'
          | 'ug'
          | 'us'
          | 'uy'
          | 'uz'
          | 'vc'
          | 've'
          | 'vg'
          | 'vi'
          | 'vn'
          | 'ye'
          | 'yt'
          | 'za'
          | 'zm'
          | 'zw';

        /**
         * Remove elements matching these CSS selectors. Applied after `includeSelectors`,
         * so an element matching both is removed.
         */
        excludeSelectors?: Array<string> | null;

        /**
         * Keep only elements matching these CSS selectors. Filtered pages ignore
         * `maxAgeMs`.
         */
        includeSelectors?: Array<string> | null;

        /**
         * Maximum cache age in milliseconds. Defaults to 3 days (259200000 ms). Maximum: 1
         * year (31536000000 ms). `0` fetches fresh.
         */
        maxAgeMs?: number | null;

        /**
         * Whether to parse PDFs and which pages to read.
         */
        pdf?: Options.Pdf;

        /**
         * Wait for CSS animations to finish before extracting, on browser-rendered pages.
         */
        settleAnimations?: boolean;

        /**
         * Return the main content without navigation or footers.
         */
        useMainContentOnly?: boolean;

        /**
         * How long to wait after initial page load, in milliseconds. `0` waits 500 ms.
         */
        waitForMs?: number;
      }

      export namespace Options {
        /**
         * Whether to parse PDFs and which pages to read.
         */
        export interface Pdf {
          /**
           * Last page to parse. Defaults to the end of the document.
           */
          end?: number;

          /**
           * Read scanned PDF pages with OCR. Pages that already have text are kept as is.
           */
          ocr?: boolean;

          /**
           * Parse PDF URLs. When false, PDFs fail with `PDF_SKIPPED`.
           */
          shouldParse?: boolean;

          /**
           * First page to parse, starting at 1.
           */
          start?: number;
        }
      }
    }
  }

  /**
   * Crawl pages starting from a URL or from a domain's sitemap.
   */
  export interface Crawl {
    /**
     * Where to find pages, with the formats and options to apply to each page.
     */
    data: Crawl.BatchUnifiedCrawlData | Crawl.Markdown | Crawl.HTML;

    /**
     * Discover and scrape pages from `data.source`.
     */
    mode: 'crawl';
  }

  export namespace Crawl {
    /**
     * The same formats and options as `POST /web/scrape`, with `source` in place of
     * `url`. Options apply to every page.
     */
    export interface BatchUnifiedCrawlData {
      /**
       * Outputs to return. Turn on as many as you need in one request.
       */
      formats: BatchUnifiedCrawlData.Formats;

      /**
       * How to find pages to crawl.
       */
      source: BatchUnifiedCrawlData.StartURL | BatchUnifiedCrawlData.Sitemap;

      /**
       * Options for the `changes` output. Use with `formats.changes: true`.
       */
      changesParams?: BatchUnifiedCrawlData.ChangesParams;

      /**
       * Query for the `highlights` output. Required with `formats.highlights: true`.
       */
      highlightsParams?: BatchUnifiedCrawlData.HighlightsParams;

      /**
       * Options for the `images` output. Use with `formats.images: true`.
       */
      imageParams?: BatchUnifiedCrawlData.ImageParams;

      /**
       * Schema and instructions for the `json` output. Required with
       * `formats.json: true`.
       */
      jsonParams?: BatchUnifiedCrawlData.JsonParams;

      /**
       * Options for the `markdown` output. Use with `formats.markdown: true`.
       */
      markdownParams?: BatchUnifiedCrawlData.MarkdownParams;

      /**
       * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
       * Defaults to 3 days.
       */
      maxAgeMs?: number;

      /**
       * URL patterns for the `network` output. Required with `formats.network: true`.
       */
      networkParams?: BatchUnifiedCrawlData.NetworkParams;

      /**
       * Your own CSS rules or a prebuilt parser, for the `parsed` output. Required with
       * `formats.parse: true`.
       */
      parseParams?: BatchUnifiedCrawlData.CustomParser | BatchUnifiedCrawlData.PrebuiltParser;

      /**
       * Options for the `product` output. Use with `formats.product: true`.
       */
      productParams?: BatchUnifiedCrawlData.ProductParams;

      /**
       * Options for the `screenshot` output. Use with `formats.screenshot: true`.
       */
      screenshotParams?: BatchUnifiedCrawlData.ScreenshotParams;

      /**
       * Browser and content settings for every output.
       */
      sharedParams?: BatchUnifiedCrawlData.SharedParams;

      /**
       * Labels for this request. Filter usage and logs by them in the dashboard or with
       * `GET /org/logs`.
       */
      tags?: Array<string>;

      /**
       * Time limit for each page, with the same behavior and defaults as in
       * `POST /web/scrape`.
       */
      timeoutOpts?: BatchUnifiedCrawlData.TimeoutOpts;

      /**
       * Not available for batches, because batches store their results. `enabled`
       * returns `ZDR_NOT_SUPPORTED`.
       */
      zdr?: 'disabled';
    }

    export namespace BatchUnifiedCrawlData {
      /**
       * Outputs to return. Turn on as many as you need in one request.
       */
      export interface Formats {
        /**
         * Return the original file or response body, untouched.
         */
        bytes?: boolean;

        /**
         * Report whether the page changed since your last scrape. Always reads the live
         * page, so `maxAgeMs` is ignored. Not available with ZDR.
         */
        changes?: boolean;

        /**
         * Return Markdown excerpts relevant to `highlightsParams.query`.
         */
        highlights?: boolean;

        /**
         * Return the rendered HTML.
         */
        html?: boolean;

        /**
         * Return the images found on the page.
         */
        images?: boolean;

        /**
         * Return structured data that matches your own schema (`jsonParams.schema`).
         */
        json?: boolean;

        /**
         * Return clean Markdown of the page, or a video's transcript.
         */
        markdown?: boolean;

        /**
         * Return the API responses a page loads, such as the JSON behind prices, from URLs
         * matching `networkParams.urls`. Raise `sharedParams.waitFor` for late data. Adds
         * 1 credit and skips the cache.
         */
        network?: boolean;

        /**
         * Return fields extracted with your CSS rules or a prebuilt parser, as `parsed`.
         */
        parse?: boolean;

        /**
         * Return product details such as name, price, and availability.
         */
        product?: boolean;

        /**
         * Return a screenshot of the page.
         */
        screenshot?: boolean;
      }

      /**
       * Discover pages by following links from one URL.
       */
      export interface StartURL {
        /**
         * Follow links from one URL.
         */
        type: 'start_url';

        /**
         * Page where crawling begins. A URL without a scheme is treated as `https://`.
         */
        url: string;

        /**
         * Limits and filters for page discovery.
         */
        controls?: StartURL.Controls;
      }

      export namespace StartURL {
        /**
         * Limits and filters for page discovery.
         */
        export interface Controls {
          /**
           * Pages to skip entirely, even when they match `follow` or `scrape`.
           */
          exclude?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;

          /**
           * Links to follow from each page. Follows all links when omitted.
           */
          follow?: Array<
            Controls.CrawlRegexMatcher | Controls.CrawlPaginationMatcher | Controls.CrawlProductMatcher
          >;

          /**
           * Follow links to subdomains.
           */
          followSubdomains?: boolean;

          /**
           * Only follow pages in these languages, or `same_as_start_url` to match the start
           * page. Follows all when omitted.
           */
          languages?:
            | 'same_as_start_url'
            | Array<
                | 'am'
                | 'ar'
                | 'az'
                | 'be'
                | 'bg'
                | 'bn'
                | 'ca'
                | 'ceb'
                | 'cs'
                | 'cy'
                | 'da'
                | 'de'
                | 'el'
                | 'en'
                | 'es'
                | 'et'
                | 'eu'
                | 'fa'
                | 'fi'
                | 'fr'
                | 'gu'
                | 'ha'
                | 'haw'
                | 'he'
                | 'hi'
                | 'hr'
                | 'hu'
                | 'hy'
                | 'id'
                | 'is'
                | 'it'
                | 'ja'
                | 'ka'
                | 'kk'
                | 'kn'
                | 'ko'
                | 'ku'
                | 'ky'
                | 'lo'
                | 'lt'
                | 'lv'
                | 'mk'
                | 'ml'
                | 'mn'
                | 'mr'
                | 'ms'
                | 'ne'
                | 'nl'
                | 'no'
                | 'or'
                | 'pa'
                | 'pl'
                | 'ps'
                | 'pt'
                | 'ro'
                | 'ru'
                | 'sk'
                | 'sl'
                | 'so'
                | 'sq'
                | 'sr'
                | 'sv'
                | 'sw'
                | 'ta'
                | 'te'
                | 'th'
                | 'tl'
                | 'tr'
                | 'uk'
                | 'ur'
                | 'uz'
                | 'vi'
                | 'yo'
                | 'zh'
              >;

          /**
           * Maximum link depth, where the start page is depth `0`. No limit when omitted.
           */
          maxDepth?: number;

          /**
           * Maximum number of pages to fetch, up to 100,000. Credits are reserved for this
           * many pages, and unused ones are refunded.
           */
          maxUrls?: number;

          /**
           * Pages to return in the results. Returns every page when omitted.
           */
          scrape?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;
        }

        export namespace Controls {
          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * More pages of a paginated list, such as page 2 of a catalog.
           */
          export interface CrawlPaginationMatcher {
            /**
             * Match the further pages of a paginated list.
             */
            kind: 'pagination';
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }
        }
      }

      /**
       * Scrape every page in a domain's sitemap. Links on those pages are not followed.
       */
      export interface Sitemap {
        /**
         * Domain whose sitemap lists the pages to scrape. A full URL is reduced to its
         * domain.
         */
        domain: string;

        /**
         * Scrape the URLs in the domain's sitemap.
         */
        type: 'sitemap';

        /**
         * Limits and filters for the sitemap URLs.
         */
        controls?: Sitemap.Controls;
      }

      export namespace Sitemap {
        /**
         * Limits and filters for the sitemap URLs.
         */
        export interface Controls {
          /**
           * Sitemap pages to skip, even when they match `scrape`.
           */
          exclude?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;

          /**
           * Skip sitemap URLs that contain these path fragments, on top of `scrape` and
           * `exclude`. `[]` keeps every URL.
           */
          excludePaths?: Array<string>;

          /**
           * Maximum number of pages to fetch, up to 100,000. Credits are reserved for this
           * many pages, and unused ones are refunded.
           */
          maxUrls?: number;

          /**
           * Sitemap pages to return in the results. Returns every listed page when omitted.
           */
          scrape?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;
        }

        export namespace Controls {
          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }
        }
      }

      /**
       * Options for the `changes` output. Use with `formats.changes: true`.
       */
      export interface ChangesParams {
        /**
         * What counts as a change: `content` compares the page content, `etag` compares
         * its `ETag` header. Any one can trigger it. `etag` falls back to `content` when
         * the page has none.
         */
        compareBy?: Array<'content' | 'etag'>;

        /**
         * Also return the lines added and removed since your last scrape, as
         * `changes.data.diff`.
         */
        diff?: boolean;

        /**
         * Name for a separate change history. Scrapes are compared only with others that
         * use the same `streamId`.
         */
        streamId?: string;
      }

      /**
       * Query for the `highlights` output. Required with `formats.highlights: true`.
       */
      export interface HighlightsParams {
        /**
         * Question or topic to find relevant passages for.
         */
        query: string;

        /**
         * Maximum combined length of the returned passages, in characters.
         */
        maxCharacters?: number;
      }

      /**
       * Options for the `images` output. Use with `formats.images: true`.
       */
      export interface ImageParams {
        /**
         * `visual` drops duplicate images and keeps the largest copy.
         */
        dedupe?: 'none' | 'visual';

        /**
         * Extra details for each image: `dimensions` adds `width` and `height`,
         * `classification` says what it shows, and `file` adds a hosted `fileUrl`.
         */
        enrich?: Array<'dimensions' | 'classification' | 'file'>;
      }

      /**
       * Schema and instructions for the `json` output. Required with
       * `formats.json: true`.
       */
      export interface JsonParams {
        /**
         * JSON Schema for the object you want back, not an example. Must describe a
         * top-level object, up to 50 KB. Make fields nullable when a page may not state
         * them.
         */
        schema: { [key: string]: unknown };

        /**
         * Extra guidance, such as which facts to prefer.
         */
        instructions?: string;
      }

      /**
       * Options for the `markdown` output. Use with `formats.markdown: true`.
       */
      export interface MarkdownParams {
        /**
         * Include image references in the Markdown (`html-conversion` only).
         */
        includeImages?: boolean;

        /**
         * Keep link URLs in the Markdown (`html-conversion` only).
         */
        includeLinks?: boolean;

        /**
         * How to write base64 images: `placeholder` shortens them, `preserve` keeps them
         * in full. Needs `includeImages` (`html-conversion` only).
         */
        inlineImages?: 'placeholder' | 'preserve';

        /**
         * Where to get the Markdown, in order of preference. `html-conversion` converts
         * the page; `markdown-direct` uses Markdown the site publishes.
         */
        sourcePreference?: Array<'html-conversion' | 'markdown-direct'>;
      }

      /**
       * URL patterns for the `network` output. Required with `formats.network: true`.
       */
      export interface NetworkParams {
        /**
         * Full-URL patterns where `*` matches any characters.
         */
        urls: Array<string>;
      }

      export interface CustomParser {
        /**
         * Output field names mapped to a CSS selector, such as `h1` or `a@href`, or a rule
         * object. Up to 100 fields, nested up to 5 levels.
         */
        rules: { [key: string]: string | CustomParser.UnionMember1 };

        /**
         * Extract fields with custom CSS rules. The default when `type` is omitted.
         */
        type?: 'custom';
      }

      export namespace CustomParser {
        export interface UnionMember1 {
          /**
           * CSS selector to match within the current page or parent rule.
           */
          selector: string;

          /**
           * What to return: `text`, `html`, an attribute such as `@href`, or nested field
           * rules. Defaults to `text`.
           */
          output?: 'text' | 'html' | string | unknown;

          /**
           * Return the first match with `item` or all matches with `list`.
           */
          type?: 'item' | 'list';
        }
      }

      export interface PrebuiltParser {
        /**
         * Prebuilt parser to run. Each one accepts specific URLs and returns its result in
         * `parsed.data`. `emails`, `phone-numbers`, and `links` read the rendered page and
         * respect content filters; the others read their source directly, independently of
         * content filters and other outputs.
         *
         * - `google-maps`: Google Maps place, search, and internal data URLs. Returns
         *   businesses in `data.results`. A search URL returns the places Google lists for
         *   the search, often more than 200 in a large city; search smaller areas with
         *   `/@{lat},{lng},{zoom}z` URLs to reach more. Businesses that hide their address
         *   have `null` address fields. Results use the country set in the URL, or the US
         *   when none is set, and come back with English labels.
         * - `google-maps-reviews`: Google Maps place, search, and `?cid=` URLs, plus
         *   `search.google.com/local/reviews` URLs, so the `google_maps_url` and
         *   `google_reviews_url` fields of `google-maps` results work as input. Returns
         *   the reviews of the place in `data.reviews` (`rating`, `date`, `isoDate`,
         *   `snippet`, `translatedSnippet`, `likes`, `user`, `media`, `response`, `link`,
         *   `id`, `language`, guided ratings in `details`, and `user.isLocalGuide`), plus
         *   the place `featureId`, `cid`, and `sort` in `data`. `sort` and `limit` set the
         *   order and count; `oldest` is exact. An unknown place returns no reviews.
         * - `google-play`: Play Store app details URLs
         *   (`play.google.com/store/apps/details?id=…`). Returns one app in `data`:
         *   details, developer contact, ratings, price, permissions, data safety, the
         *   storefront country the record describes, and `is_available` (whether the app
         *   is offered there). Ratings are counted per storefront, so `rating`,
         *   `rating_count`, and `rating_histogram` are `null` where nobody rated the app.
         *   The language and storefront country set in the URL apply (default English and
         *   the US); without a storefront country, an app not offered in the US is read
         *   from the country of its developer. An app Google Play does not list in the
         *   storefront is read from the GB storefront (the US one when GB was asked for);
         *   with a storefront country set, it comes back under that country with
         *   `is_available` false and no ratings, price or chart rank.
         * - `google-play-reviews`: Same URLs as `google-play`. Returns up to the 200
         *   newest reviews in the language set in the URL, with developer replies, in
         *   `data.reviews`; an app with fewer such reviews returns them all.
         * - `app-store`: App Store app URLs (`apps.apple.com/us/app/…/id…`). Returns one
         *   app in `data`: details, developer, ratings, price, version, and screenshots.
         *   The country in the path sets the storefront (default `us`).
         * - `app-store-reviews`: Same URLs as `app-store`. Returns up to the 500 newest
         *   reviews in `data.reviews`.
         * - `g2-reviews`: G2 product URLs (`g2.com/products/…`), following renamed
         *   products. Returns the 25 most recently published reviews in `data.reviews`
         *   (rating, title, likes, dislikes, `problems_solved`, reviewer role, company
         *   size, and industry), plus `data.product`. Keeps star-rating filters from the
         *   URL (`filters[nps_score][]=1` to `5`) and ignores other filters, sort orders,
         *   and pages.
         * - `instagram-profile`: Public profile URLs (`instagram.com/{username}`). Returns
         *   one profile in `data`: bio, links, follower and post counts, verified and
         *   private flags, and `latest_posts` (up to the 12 posts at the top of the
         *   profile, newest first). Instagram no longer shows signed-out visitors business
         *   details or similar accounts, so `is_business_account`,
         *   `is_professional_account`, `category`, and `business_address` are `null` and
         *   `similar_accounts` is empty. Instagram lists pinned posts first, so posts with
         *   `is_pinned: true` can be older. When Instagram shows only a rounded post count
         *   (such as 32K), `post_count` is that rounded number and `is_post_count_rounded`
         *   is `true`.
         * - `instagram-post`: Post and reel URLs (`/p/…`, `/reel/…`). Returns one post in
         *   `data`: caption, hashtags, mentions, like, comment, and view counts
         *   (`like_count` and `view_count` are `null` when the owner hides them; a reel's
         *   `view_count` is its play count, which Instagram shows signed-out visitors only
         *   for the owner's newest reels, so it is `null` for older ones), media URLs,
         *   tagged users, collaborators, location, and about the top 14 comments in
         *   `data.comments`.
         * - `instagram-feed`: Hashtag and keyword URLs (`/explore/tags/…`, `/popular/…`)
         *   return the top posts; location URLs (`/explore/locations/{id}/…`) return
         *   recent posts. Posts are in `data.posts`; keyword posts carry only the
         *   shortcode, owner, thumbnail, and views, plus the caption when Instagram shows
         *   it. All three Instagram parsers read public data without signing in, so
         *   private accounts return no posts and follower lists are unavailable.
         * - `tiktok-profile`: Public profile URLs (`tiktok.com/@{username}`). Returns one
         *   profile in `data`: nickname, bio, bio link, follower, following, like, and
         *   video counts, verified, private, and business flags, and business category.
         *   Does not list videos.
         * - `tiktok-video`: Video and photo post URLs (`/@{username}/video/{id}`,
         *   `/@{username}/photo/{id}`). Returns one post in `data`: caption, hashtags,
         *   mentions, author, view, like, comment, share, save, and repost counts,
         *   duration, thumbnail, a `video_url` that downloads without cookies,
         *   `image_urls` for photo posts, music, location, and ad, paid-partnership, and
         *   AI-generated flags.
         * - `tiktok-feed`: Profile (`tiktok.com/@{username}`) and hashtag (`/tag/{name}`)
         *   URLs. Returns videos in the `tiktok-video` shape in `data.videos`: up to the
         *   latest 15 from a profile, or up to the top 30 from a hashtag. TikTok sometimes
         *   leaves a few videos out of a page, so fewer can come back.
         * - `tiktok-comments`: Video and photo post URLs. Returns the first 20 comments in
         *   `data.comments`: text, `posted_at`, like and reply counts, whether the author
         *   liked it, and the commenter.
         * - `tiktok-followers`, `tiktok-following`: Profile URLs. Return up to 30 accounts
         *   in `data.users`, in the `tiktok-profile` shape.
         * - `tiktok-user-search`: User search URLs (`/search/user?q={query}`). Returns the
         *   top 10 accounts in `data.users`: `id`, `username`, `nickname`, `biography`,
         *   `avatar_url`, `sec_uid`, `follower_count`, `like_count`, and `is_verified`.
         *   The TikTok parsers accept `tiktok.com`, `www.tiktok.com`, and `m.tiktok.com`
         *   URLs, not short links (`vm.tiktok.com`, `vt.tiktok.com`, `tiktok.com/t/…`).
         * - `reddit-post`: Post URLs (`reddit.com/r/{subreddit}/comments/{id}`,
         *   `reddit.com/comments/{id}`, `redd.it/{id}`). Returns the post in `data.post`:
         *   title, body as Markdown, type (`text`, `link`, `image`, `gallery`, or
         *   `video`), `link_url`, subreddit, author, flairs, score, `upvote_ratio`,
         *   comment and crosspost counts, NSFW, spoiler, locked, stickied, and archived
         *   flags, images (every gallery image in order), and video (an MP4 `url` plus an
         *   `hls_url` that carries the audio). `data.comments` holds the comment tree;
         *   each comment has `id`, `author`, `body` (Markdown), `score`, `posted_at`,
         *   `depth`, `parent_id`, `url`, `is_submitter`, `is_deleted`, and its `replies`.
         *   `limit` caps the total number of comments (default 100), filled shallowest
         *   first so whole conversations are kept, and `data.has_more_comments` says
         *   whether the thread has more. The `sort` in the URL (`best`, `top`, `new`,
         *   `controversial`, `old`, `qa`) orders the comments.
         * - `reddit-search`: Search URLs (`reddit.com/search?q={query}`, or
         *   `reddit.com/r/{subreddit}/search?q={query}` to search one subreddit). With
         *   `type=link` or no `type`, returns posts in the `reddit-post` shape in
         *   `data.posts`, ordered by the `sort` in the URL (`relevance`, `hot`, `top`,
         *   `new`, `comments`) within its `t` time range (`hour`, `day`, `week`, `month`,
         *   `year`, `all`). `type=sr` returns communities in `data.communities` (name,
         *   title, description, sidebar, `subscriber_count`, `created_at`, type, NSFW and
         *   quarantine flags, language, category, icon and banner URLs, and allowed post
         *   types). `type=user` returns accounts in `data.users` (username,
         *   `display_name`, bio, `created_at`, post and comment karma, avatar and banner
         *   URLs, and verified, employee, moderator, premium, and NSFW flags). `limit`
         *   caps the number of results (default 100), in the order Reddit returns them,
         *   and `data.has_more` says whether Reddit has more.
         * - `reddit-subreddit`: Subreddit URLs (`reddit.com/r/{subreddit}`, optionally
         *   followed by `/hot`, `/new`, `/top`, `/rising`, or `/controversial`, with `t`
         *   setting the time range of `top` and `controversial`, default `day`). Returns
         *   `data.subreddit` in the community shape of `reddit-search`, `data.rules`
         *   (`name`, `description`, `applies_to`, `violation_reason`, `created_at`), and
         *   `data.posts` in the `reddit-post` shape, ordered like the tab (default `hot`)
         *   with stickied posts flagged. `r/all` and `r/popular` return posts with `null`
         *   `subreddit` and `rules`. `limit` caps the posts (default 100) and
         *   `data.has_more` says whether Reddit has more. Private and quarantined
         *   subreddits return `WEBSITE_ACCESS_ERROR`.
         * - `reddit-user`: Profile URLs (`reddit.com/user/{username}` or
         *   `reddit.com/u/{username}`, optionally followed by `/overview`, `/submitted`,
         *   or `/comments`, with `sort` set to `new`, `hot`, `top`, or `controversial` and
         *   `t` setting the time range of `top` and `controversial`, default `all`).
         *   Returns `data.user` (`id`, `username`, `display_name`, bio, `created_at`, post
         *   and comment karma, avatar and banner URLs, and verified, suspended, employee,
         *   moderator, premium, and NSFW flags), `data.trophies` (`name`, `description`,
         *   `icon_url`, `granted_at`, `url`), `data.moderated_communities` (`name`,
         *   `title`, `url`, `subscriber_count`, `icon_url`, `is_nsfw`), `data.posts` in
         *   the `reddit-post` shape, and `data.comments`, each with `id`, `author`, `body`
         *   (Markdown), `score`, `posted_at`, `edited_at`, `url`, `subreddit`, `parent_id`
         *   (`null` for a top-level comment), `is_submitter`, `is_stickied`,
         *   `distinguished`, `award_count`, and the post it was left on (`id`, `title`,
         *   `url`, `author`, `is_nsfw`). The overview tab returns both posts and comments;
         *   `submitted` returns `null` comments and `comments` returns `null` posts.
         *   `limit` caps posts and comments together (default 100) and `data.has_more`
         *   says whether Reddit has more. Users who hide their activity return empty
         *   lists, and suspended accounts return their profile with `null` posts and
         *   comments.
         * - `yelp-search`: Yelp search URLs with `find_desc` and `find_loc`; `start` sets
         *   the result offset. Returns up to 20 ranked organic businesses in
         *   `data.businesses`, with `total` and `pagination`.
         * - `yelp-reviews`: Yelp business URLs (`yelp.com/biz/{alias}`); optional `start`
         *   sets the offset. Returns up to 20 of the latest public reviews, always newest
         *   first, in `data.reviews`, with business details and `pagination.next_offset`.
         *   Each review has rating, full text, `updated_at`, and author (`id` from the
         *   reviewer profile URL, `url` linking to that profile, `name`, `location`, and
         *   `review_count`); owner replies and photos are not included. Unsupported sort
         *   and review filters are rejected; tracking parameters are ignored.
         * - `tripadvisor-reviews`: Tripadvisor hotel, restaurant, and attraction review
         *   URLs (`tripadvisor.com/Hotel_Review-g{geo}-d{id}-Reviews-….html`, on any
         *   Tripadvisor country domain); `-or{N}-` in the path sets the offset. Returns 20
         *   reviews in `data.reviews` in the order Tripadvisor shows them, with
         *   `data.location` (`id`, `name`, `type`, `url`, `review_count`) and
         *   `pagination.next_offset`. Each review has `id`, `url`, `title`, full text,
         *   `rating`, `language`, `published_at`, `visit_month`, `helpful_votes`,
         *   `subratings`, `photo_urls`, `owner_response` (`text`, `published_at`,
         *   `author_name`), and `author` (`id`, `username`, `name`, `url`,
         *   `contribution_count`). An unknown location returns no reviews.
         * - `amazon-search`: Amazon search URLs on amazon.com, amazon.ca, amazon.co.uk,
         *   amazon.de, or amazon.co.jp (`amazon.com/s?k={query}`); `page` sets the results
         *   page and the optional `zip` localizes prices, availability, and ads to a
         *   delivery ZIP or postal code in that marketplace. Prices come back in the
         *   marketplace's currency. Returns ranked results in `data.organic` and sponsored
         *   product ads in `data.paid`, each with `pos`, `asin`, `title`, `url`, `price`,
         *   `currency`, `rating`, `reviews_count`, `is_prime`, and `url_image`; paid
         *   results also carry Amazon's `ad_id` and `placement` (such as `sp_atf`, top of
         *   search). `data.ads` lists every other ad unit on the page in page order:
         *   Sponsored Brands banners, Sponsored Brands videos, sponsored product
         *   carousels, and display ads, each with `pos`, `type`, `placement`, `brand`,
         *   `headline`, `campaign_id`, `ad_id`, `advertiser_id`, `video_url`, and the
         *   advertised `products` in the result shape. Also returns `delivery_zip`,
         *   `ads_rendered` (`false` when the page came back without any ads; such pages
         *   are not billed), and `html` (the localized raw page).
         * - `amazon-product`: Amazon product URLs on amazon.com, amazon.ca, amazon.co.uk,
         *   amazon.de, or amazon.co.jp (`amazon.com/dp/{ASIN}`); the optional `zip`
         *   localizes price, availability, and delivery to a delivery ZIP or postal code
         *   in that marketplace. Add `keywords` to the URL
         *   (`amazon.com/dp/{ASIN}?keywords=fish+oil`) to request the page as opened from
         *   a search for that keyword; in a batch, each URL can carry its own. Amazon
         *   often serves the page without its sponsored product carousels; set
         *   `includeAds` to `true` to retry for them. Returns `asin`, `title`, `brand`,
         *   `price`, `price_regular`, `currency`, `availability`, `in_stock`, `rating`,
         *   `reviews_count`, `seller`, `ships_from`, `delivery` (each with `date`,
         *   `price`, and `condition`), `delivery_zip`, `category`, `bullet_points`,
         *   `images`, `ads_rendered` (`false` when the returned page has no sponsored
         *   product carousels; such pages are still billed), and the desktop product page
         *   as `html`, whose sponsored carousels can come from a second request for the
         *   same product when `includeAds` is `true`. The page can omit the reviews
         *   section and A+ content (use `amazon-reviews` for reviews).
         * - `amazon-pricing`: every seller offer for an Amazon product URL on amazon.com,
         *   amazon.ca, amazon.co.uk, or amazon.de (`amazon.com/dp/{ASIN}`), read from
         *   Amazon's all-offers panel; the optional `zip` localizes the Buy Box winner and
         *   delivery to a delivery ZIP or postal code in that marketplace. Prices come
         *   back in the marketplace's currency. Returns `asin`, `title`, `rating`,
         *   `reviews_count`, `url_image`, and `offers`, each with `buybox`, `price`,
         *   `currency`, `condition`, `seller`, `seller_id`, `fulfilled_by_amazon`,
         *   `ships_from`, `seller_rating`, `seller_ratings_count`,
         *   `seller_positive_percent`, and `delivery` (each with `date` and `price`).
         * - `amazon-bestsellers`: Amazon Best Sellers and New Releases category URLs on
         *   amazon.com, amazon.ca, amazon.co.uk, or amazon.de
         *   (`amazon.com/gp/bestsellers/{category}`,
         *   `amazon.com/gp/new-releases/{category}`, or `.../zgbs/{category}/{node}`);
         *   `?pg=2` reads ranks 51 to 100, and the optional `zip` localizes prices to a
         *   delivery ZIP or postal code in that marketplace. Prices come back in the
         *   marketplace's currency. Returns `category`, `page`, and the page's 50 ranked
         *   `results`, each with `pos`, `asin`, `title`, `url`, `price`, `currency`,
         *   `rating`, `reviews_count`, and `url_image`.
         * - `amazon-seller`: Amazon seller profile URLs on amazon.com, amazon.ca,
         *   amazon.co.uk, or amazon.de (`amazon.com/sp?seller={seller ID}`, or the
         *   `/gp/aag/main?seller=` links offers point to). Returns `seller_id`, `name`,
         *   `logo`, `storefront_url`, `rating`, `positive_percent`, `ratings_count` (last
         *   12 months), `ratings_breakdown` (rating counts by star for `last_30_days`,
         *   `last_90_days`, `last_12_months`, and `lifetime`), `about`, `business_name`,
         *   `business_address`, `phone`, and `recent_feedback`, each with `rating`,
         *   `text`, `author`, and `date`.
         * - `amazon-reviews`: Amazon product URLs on amazon.com, amazon.ca, amazon.co.uk,
         *   or amazon.de (`amazon.com/dp/{ASIN}`); the summary and aspects come in the
         *   language of that marketplace. Returns `asin`, `url`, `rating`,
         *   `reviews_count`, `rating_distribution` (percent of ratings for `five_star`
         *   through `one_star`), `summary` (the "Customers say" overview), and `aspects`,
         *   each with `name`, `sentiment`, `summary`, `mentions`, `sentiment_mentions`,
         *   and `excerpts` (review quotes with `review_id` and `text`).
         * - `poshmark-listing`: Poshmark listing URLs on poshmark.com or poshmark.ca
         *   (`poshmark.com/listing/{slug}-{listing ID}`). Returns `id`, `url`, `title`,
         *   `description`, `brand`, `department`, `category`, `subcategories`, `size`,
         *   `size_system`, `condition` (Poshmark's code, such as `nwt` or `ug`) and
         *   `condition_label`, `colors`, `style_tags`, `currency`, `price` (the current
         *   asking price, which for sold listings is the last asking price, not an
         *   accepted offer), `original_price`, `first_listed_price`, `price_drop_percent`,
         *   `status` (`available`, `sold_out`, or `not_for_sale`), `status_changed_at`,
         *   `sold_at`, `is_multi_item`, `quantity_available`, `quantity_sold`,
         *   `like_count`, `comment_count`, `share_count`, `has_offer`, `created_at`,
         *   `first_published_at`, `updated_at`, `images`, and `seller` (`username`,
         *   `display_handle`).
         * - `poshmark-search`: Poshmark search URLs on poshmark.com or poshmark.ca
         *   (`poshmark.com/search?query={terms}`). Reads `query`, `availability`
         *   (`available` or `sold_out`), `sort_by` (such as `added_desc`, `price_asc`, or
         *   `price_desc`), and `brand`; other filters are ignored. Returns `query`,
         *   `total_count`, up to 48 `listings` with the same fields as `poshmark-listing`
         *   except `price_drop_percent`, and `next_page_url` for the next page.
         * - `shopgoodwill-item`: ShopGoodwill item URLs
         *   (`shopgoodwill.com/item/{item ID}`), open or ended. Returns `id`, `url`,
         *   `title`, `description_html`, `category_id`, `category_path`, `seller` (`id`,
         *   `name`, `city`, `state`), `status` (`active`, `sold`, or `ended_unsold`),
         *   `is_auction`, `current_price`, `sold_price` (the winning bid or Buy Now price,
         *   `null` unless sold), `starting_price`, `buy_now_price`, `minimum_bid`,
         *   `bid_increment`, `bid_count`, `has_reserve`, `is_reserve_met`, `quantity`,
         *   `start_time` and `end_time` (Pacific time without an offset), `shipping_price`
         *   (`null` when ShopGoodwill quotes shipping from the buyer's ZIP code at
         *   checkout, or for pickup-only items), `handling_price`, `is_pickup_only`,
         *   `images`, and `bids` (`amount`, `time`, `is_buy_now`, `is_winning`; bidder
         *   names are left out).
         * - `shopgoodwill-search`: ShopGoodwill search URLs as the site builds them
         *   (`shopgoodwill.com/categories/listing?st={terms}`), with the same query keys,
         *   for example `sca=true` and `cadb={days}` for auctions closed in the last days,
         *   `col` and `desc` for sorting, `p` and `ps` for paging. Returns `total_count`,
         *   `page`, up to `ps` (default 40) `items` with `id`, `url`, `title`, `category`,
         *   `category_path`, `current_price`, `buy_now_price`, `bid_count`, `has_ended`,
         *   `start_time`, `end_time`, `shipping_price` (`null` when quoted at checkout;
         *   pickup-only items can show a nominal price), `image`, and `seller_id`, and
         *   `next_page_url`. Whether a closed auction sold is only in `shopgoodwill-item`.
         * - `goat-product`: GOAT product URLs (`goat.com/sneakers/{slug}` or
         *   `goat.com/apparel/{slug}`, optionally with a locale such as `/en-us/`).
         *   Returns `id`, `slug`, `url`, `name`, `brand`, `sku`, `colorway`, `color`,
         *   `nickname`, `designer`, `silhouette`, `gender`, `category`, `product_type`,
         *   `taxonomy`, `retail_price`, `release_date`, `story`, `size_unit`, `status`,
         *   `images`, `currency` (`USD`), and `offers`, one per size, shoe condition
         *   (`new_no_defects`, `new_with_defects`, or `used`) and box condition, each with
         *   `size`, `shoe_condition`, `box_condition`, `lowest_price`,
         *   `instant_ship_lowest_price`, `last_sold_price`, and `stock_status`. Prices are
         *   US prices in dollars, `null` when there is none.
         * - `goat-search`: GOAT search URLs (`goat.com/search?query={terms}`, optionally
         *   with `page`). Returns `query`, `total_count`, `page`, up to 48 `products` with
         *   `id`, `slug`, `url`, `title`, `brand`, `image`, `retail_price`,
         *   `lowest_price`, `instant_ship_lowest_price`, `is_under_retail`, `in_stock`,
         *   `release_date`, `category`, `product_type`, `silhouette`, and `gender`, and
         *   `next_page_url`.
         * - `stockx-product`: StockX product URLs (`stockx.com/{slug}`, optionally with a
         *   locale such as `/en-gb/`). Returns `id`, `slug`, `url`, `title`, `brand`,
         *   `model`, `category`, `gender`, `condition`, `style_id`, `colorway`,
         *   `retail_price`, `release_date`, `description`, `image`, `images_360`,
         *   `currency` (`USD`), `market` for the whole product and `variants` for each
         *   size (`id`, `size`), each with `lowest_ask`, `highest_bid`, `ask_count`,
         *   `bid_count`, `last_sale`, and `last_sale_change_percent`, and `recent_sales`,
         *   the last 50 sales with `amount`, `size`, `sold_at`, and `order_type`. Prices
         *   are US market prices in dollars.
         * - `stockx-search`: StockX search URLs (`stockx.com/search?s={terms}`, optionally
         *   with `page`). Returns `query`, `total_count` (StockX stops at 1,000), `page`,
         *   up to 40 `products` with `id`, `slug`, `url`, `title`, `brand`, `category`,
         *   `image`, `release_date`, `lowest_ask`, `highest_bid`, `last_sale`,
         *   `sales_last_72_hours`, `sales_last_90_days`, `annual_average_price`,
         *   `annual_volatility`, and `annual_price_premium`, and `next_page_url`.
         * - `farfetch-product`: Farfetch product URLs
         *   (`farfetch.com/shopping/{department}/{slug}-item-{product ID}.aspx`,
         *   optionally with a locale such as `/uk/`). Returns `id`, `url`, `status`
         *   (`online`, or `offline` or `obsolete` for products Farfetch no longer sells,
         *   which come back with no other data), `brand`, `name`, `gender`, `images`,
         *   `currency` (`USD`), `lowest_price` (the lowest in-stock price, `null` when
         *   sold out), and `offers`, one per in-stock size, each with `size`,
         *   `full_price`, `final_price`, `price_type` (`FULL` or `SALE`), `quantity`,
         *   `merchant` (`id`, `name`), and `stock_type` (`INTERNATIONAL` or `LOCAL`).
         *   Prices are US prices in dollars whatever the URL's locale.
         * - `farfetch-search`: Farfetch search URLs
         *   (`farfetch.com/shopping/{women, men or kids}/search/items.aspx?q={terms}`,
         *   optionally with `page`); other filters and sorting are ignored. Returns
         *   `query`, `department`, `total_count`, `page`, up to 90 `products` with `id`,
         *   `url`, `brand`, `name`, `image`, `currency`, `full_price`, `final_price`,
         *   `price_type`, and `stock_quantity`, and `next_page_url`.
         * - `ebay-listing`: eBay item URLs (`ebay.com/itm/{item ID}`, on an
         *   English-language eBay site: com, co.uk, com.au, ca, ie, com.sg, com.my, com.hk
         *   or ph; optionally with `?var={variation ID}`). Returns one listing in `data`,
         *   read from the item page and the seller description: `external_id`,
         *   `listing_type` (`active`, `sold`, or `ended`), `ended_reason` (`sold`,
         *   `ended_unsold`, or `out_of_stock`), `buying_format` (`auction`, `best_offer`,
         *   or `fixed_price`), best-offer flags, `price_native` and `currency` in the
         *   listing currency (`price_converted_native` when eBay converts it), list price
         *   and discount, bid count, reserve, auction end, `ended_at` and `sold_at`,
         *   shipping cost, service, item location and import charges, quantity sold and
         *   available, watchers, views, and carts in `demand`, `title`, `subtitle`,
         *   `description` (plain text, up to 8,000 characters), `brand`, condition
         *   (`condition_raw`, `condition_id`, `condition_notes`), Authenticity Guarantee
         *   and Top Rated Plus flags, returns, product rating, category id and path,
         *   `identifiers` and `specs` from the item specifics, variations with
         *   per-variation price and stock, `seller` (handle, store, feedback, member
         *   since, items sold), and up to 24 photos in `image_urls` and `media`. Fields
         *   eBay does not show for a listing are `null` or empty.
         * - `ebay-search`: eBay search URLs (`ebay.com/sch/i.html?_nkw={terms}`, on the
         *   same eBay sites as `ebay-listing`), with the filters, sort, page size (`_ipg`)
         *   and page (`_pgn`) set in the URL. Returns `query_context` (`query`,
         *   `effective_query`, `query_rewritten`, `category_id`, `applied_filters`,
         *   `pagination` with `total_results_est` and `next_page_url`, and `facets`:
         *   categories, conditions and brands with counts, and price buckets) and `items`,
         *   the results matching the whole query in page order, in the `ebay-listing`
         *   shape plus `serp_position`, `is_sponsored`, and `extensions` (the badge
         *   strings on the result card). Fields a result card does not show are `null` or
         *   empty. eBay sends searches for sold or completed listings (`LH_Sold=1` or
         *   `LH_Complete=1`) to its sign-in page; those return `WEBSITE_BLOCKED`, while a
         *   search with no results returns empty `items`.
         * - `emails`: Any page. Returns its email addresses in `data.emails`
         *   (`[{ email }]`), read from `mailto:` links, Cloudflare-protected addresses,
         *   and visible text.
         * - `phone-numbers`: Any page. Returns its valid phone numbers in E.164 format in
         *   `data.phone_numbers` (`[{ phone }]`), read from `tel:` links and visible text.
         *   Numbers without a country code are read for the country of the site TLD (US by
         *   default).
         * - `links`: Any page. Returns its unique HTTP and HTTPS links as absolute URLs in
         *   `data.links` (`[{ url, text }]`). `text` falls back to `aria-label` or image
         *   alt text and is `null` when a link has none.
         */
        parser:
          | 'google-maps'
          | 'google-maps-reviews'
          | 'google-play'
          | 'google-play-reviews'
          | 'app-store'
          | 'app-store-reviews'
          | 'g2-reviews'
          | 'instagram-profile'
          | 'instagram-post'
          | 'instagram-feed'
          | 'tiktok-profile'
          | 'tiktok-video'
          | 'tiktok-feed'
          | 'tiktok-comments'
          | 'tiktok-followers'
          | 'tiktok-following'
          | 'tiktok-user-search'
          | 'reddit-post'
          | 'reddit-search'
          | 'reddit-subreddit'
          | 'reddit-user'
          | 'yelp-search'
          | 'yelp-reviews'
          | 'tripadvisor-reviews'
          | 'amazon-search'
          | 'amazon-product'
          | 'amazon-pricing'
          | 'amazon-bestsellers'
          | 'amazon-seller'
          | 'amazon-reviews'
          | 'poshmark-listing'
          | 'poshmark-search'
          | 'shopgoodwill-item'
          | 'shopgoodwill-search'
          | 'goat-product'
          | 'goat-search'
          | 'stockx-product'
          | 'stockx-search'
          | 'farfetch-product'
          | 'farfetch-search'
          | 'ebay-listing'
          | 'ebay-search'
          | 'emails'
          | 'phone-numbers'
          | 'links';

        /**
         * Use a prebuilt parser instead of custom rules.
         */
        type: 'prebuilt';

        /**
         * Set to `true` to retry `amazon-product` pages that come back without sponsored
         * product carousels, which can add up to 40 seconds. Defaults to `false`. Only
         * this parser accepts it.
         */
        includeAds?: boolean;

        /**
         * Maximum number of reviews, comments, or posts to return. Defaults to 100. Works
         * with `google-maps-reviews` and the Reddit parsers.
         */
        limit?: number;

        /**
         * Order of reviews for `google-maps-reviews`: `newest` (default), `oldest`,
         * `relevant`, `highest`, or `lowest`. Only this parser accepts it.
         */
        sort?: 'newest' | 'oldest' | 'relevant' | 'highest' | 'lowest';

        /**
         * Delivery ZIP or postal code that `amazon-search`, `amazon-product`,
         * `amazon-pricing`, and `amazon-bestsellers` localize prices, availability,
         * delivery, offers, and ads to, in the format of the URL's marketplace (for
         * example `10001`, `M5V 2T6`, `SW1A 1AA`, or `10115`). Without it, amazon.com
         * picks a location from the exit IP and the other marketplaces deliver to their
         * capital (`M5V 2T6`, `EC1A 1BB`, `10115`). Only these parsers accept it.
         */
        zip?: string;
      }

      /**
       * Options for the `product` output. Use with `formats.product: true`.
       */
      export interface ProductParams {
        /**
         * Drop duplicate product images and keep the largest copy.
         */
        dedupeImages?: boolean;

        /**
         * @deprecated Ignored. The AI fallback runs automatically.
         */
        useAIFallback?: boolean;
      }

      /**
       * Options for the `screenshot` output. Use with `formats.screenshot: true`.
       */
      export interface ScreenshotParams {
        /**
         * What to capture: `viewport`, `fullPage`, one element, or a rectangle. Up to 40
         * megapixels.
         */
        area?: 'viewport' | 'fullPage' | ScreenshotParams.Element | ScreenshotParams.Rectangle;

        /**
         * Image format for the screenshot.
         */
        format?: 'png' | 'jpeg' | 'webp';
      }

      export namespace ScreenshotParams {
        export interface Element {
          /**
           * CSS selector matching exactly one visible element.
           */
          selector: string;
        }

        /**
         * Rectangle to capture, in pixels from the document origin.
         */
        export interface Rectangle {
          /**
           * Height of the capture in pixels.
           */
          height: number;

          /**
           * Width of the capture in pixels.
           */
          width: number;

          /**
           * Left edge of the capture, in pixels from the document origin.
           */
          x: number;

          /**
           * Top edge of the capture, in pixels from the document origin.
           */
          y: number;
        }
      }

      /**
       * Browser and content settings for every output.
       */
      export interface SharedParams {
        /**
         * Browser steps to run, in order, before capture. Requires pay as you go or a
         * subscription. Skips the cache. On synchronous scrapes, returning requested HTML,
         * a screenshot, or both after a failed or skipped step incurs a single 2-credit
         * base charge. Normal burst pricing and exemptions apply.
         */
        actions?: Array<
          SharedParams.Perform | SharedParams.Scroll | SharedParams.Wait | SharedParams.WaitFor
        >;

        /**
         * Country to scrape from, as an ISO 3166-1 alpha-2 code such as `US`.
         */
        country?: string;

        /**
         * Your own HTTP proxy. The page is fetched only through it, uncached. Can't be
         * combined with `country`, `profile`, `productParams.dedupeImages`, or prebuilt
         * parsers other than `emails`, `phone-numbers`, and `links`.
         */
        customProxy?: SharedParams.CustomProxy;

        /**
         * Accept cookie banners before actions and capture.
         */
        dismissCookies?: boolean;

        /**
         * Close other popups before actions and capture.
         */
        dismissPopups?: boolean;

        /**
         * Remove elements matching these CSS selectors. Overrides `includeSelectors`.
         */
        excludeSelectors?: Array<string>;

        /**
         * HTTP headers to send to the site. Skips the cache.
         */
        headers?: { [key: string]: string };

        /**
         * Which iframes to include in HTML and text outputs. `auto` includes the ones that
         * hold page content and skips ads and widgets. `true` includes every iframe;
         * `false` includes none.
         */
        includeFrames?: boolean | 'auto';

        /**
         * Keep only elements matching these CSS selectors.
         */
        includeSelectors?: Array<string>;

        /**
         * Keep only the main content, without navigation, headers, footers, or sidebars.
         * Does not affect `screenshot`, `bytes`, or `product`.
         */
        mainContentOnly?: boolean;

        /**
         * Options for parsing documents such as PDFs.
         */
        parsers?: SharedParams.Parsers;

        /**
         * Scrape as a signed-in user. Create a profile with `type: "new"` and your
         * credentials, then reuse it with `type: "existing"`. Requires an HTTPS URL and
         * either pay as you go or a subscription. Can't be combined with ZDR, custom
         * headers, `formats.bytes`, or prebuilt parsers other than `emails`,
         * `phone-numbers`, and `links`.
         */
        profile?: SharedParams.Existing | SharedParams.New;

        /**
         * Let CSS animations finish before capture. Defaults to `true` for screenshots.
         */
        settleAnimations?: boolean;

        /**
         * View the page in light or dark mode.
         */
        theme?: 'light' | 'dark';

        /**
         * Browser window size in pixels. Defaults to 1920 × 1080. If you set only one
         * side, `width` defaults to 1440 and `height` to 900.
         */
        viewport?: SharedParams.Viewport;

        /**
         * Time to wait before capture, in milliseconds, or a CSS selector to wait for.
         * Defaults to 500 ms, or 2000 ms when `includeFrames` is `true` or the URL ends in
         * `.xml`.
         */
        waitFor?: number | string;
      }

      export namespace SharedParams {
        export interface Perform {
          /**
           * One browser instruction, such as clicking a button or entering text.
           */
          action: string;

          /**
           * Follow a plain-language instruction.
           */
          type: 'perform';
        }

        export interface Scroll {
          /**
           * Scroll the page or a container.
           */
          type: 'scroll';

          /**
           * Distance per scroll step: a number of pixels, one `viewport`, or `max` to reach
           * the end.
           */
          amount?: number | 'viewport' | 'max';

          /**
           * Direction to scroll.
           */
          direction?: 'down' | 'up' | 'left' | 'right';

          /**
           * Maximum number of scroll steps for this action.
           */
          maxScrolls?: number;

          /**
           * CSS selector of the container to scroll. Omit to scroll the page.
           */
          selector?: string;
        }

        export interface Wait {
          /**
           * How long to pause before the next action, in milliseconds.
           */
          milliseconds: number;

          /**
           * Pause for a fixed time.
           */
          type: 'wait';
        }

        export interface WaitFor {
          /**
           * CSS selector to wait for before continuing.
           */
          selector: string;

          /**
           * Wait for an element matching `selector`.
           */
          type: 'waitFor';
        }

        /**
         * Your own HTTP proxy. The page is fetched only through it, uncached. Can't be
         * combined with `country`, `profile`, `productParams.dedupeImages`, or prebuilt
         * parsers other than `emails`, `phone-numbers`, and `links`.
         */
        export interface CustomProxy {
          /**
           * Public hostname or IPv4 address of the proxy, without protocol or port.
           */
          host: string;

          /**
           * Port the proxy listens on, from 1 to 65535.
           */
          port: number;

          /**
           * Password for proxy authentication, if it needs one.
           */
          password?: string;

          /**
           * Username for proxy authentication, if it needs one.
           */
          username?: string;
        }

        /**
         * Options for parsing documents such as PDFs.
         */
        export interface Parsers {
          /**
           * Page range, OCR, and page markers for PDFs.
           */
          pdf?: Parsers.Pdf;
        }

        export namespace Parsers {
          /**
           * Page range, OCR, and page markers for PDFs.
           */
          export interface Pdf {
            /**
             * Last page to parse. Defaults to the end of the document.
             */
            endPage?: number;

            /**
             * Start each PDF page with a `<!-- page N -->` marker, where `N` is the original
             * page number. Skips the cache.
             */
            includeNumberedPages?: boolean;

            /**
             * `auto` reads scanned pages with OCR. Adds 1 credit per page read.
             */
            ocr?: 'off' | 'auto';

            /**
             * First page to parse, starting at 1.
             */
            startPage?: number;
          }
        }

        export interface Existing {
          /**
           * ID of the browser profile, from `profile.id` in an earlier scrape response.
           */
          profileId: string;

          /**
           * Reuse a saved browser profile.
           */
          type: 'existing';
        }

        export interface New {
          /**
           * Username or email address for the website.
           */
          identifier: string;

          /**
           * Password for the website. Used to sign in and never stored.
           */
          password: string;

          /**
           * Sign in and save a new browser profile.
           */
          type: 'new';

          /**
           * Label for the profile, shown by `GET /org/browser/profiles`.
           */
          description?: string;
        }

        /**
         * Browser window size in pixels. Defaults to 1920 × 1080. If you set only one
         * side, `width` defaults to 1440 and `height` to 900.
         */
        export interface Viewport {
          /**
           * Browser viewport height in pixels.
           */
          height?: number;

          /**
           * Browser viewport width in pixels.
           */
          width?: number;
        }
      }

      /**
       * Time limit for each page, with the same behavior and defaults as in
       * `POST /web/scrape`.
       */
      export interface TimeoutOpts {
        /**
         * Time limit in milliseconds.
         */
        milliseconds: number;

        /**
         * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
         * in time. `return-partial` requires at least 5000 ms. On `POST /web/scrape`, a
         * single late output fails with `REQUEST_TIMEOUT` inside a 200 response either
         * way.
         */
        behavior?: 'fail' | 'return-partial';
      }
    }

    /**
     * @deprecated Crawl pages and return Markdown.
     */
    export interface Markdown {
      /**
       * Return page content as Markdown.
       */
      format: 'markdown';

      /**
       * How to find pages to crawl.
       */
      source: Markdown.StartURL | Markdown.Sitemap;

      /**
       * Options for Markdown output.
       */
      options?: Markdown.Options;
    }

    export namespace Markdown {
      /**
       * Discover pages by following links from one URL.
       */
      export interface StartURL {
        /**
         * Follow links from one URL.
         */
        type: 'start_url';

        /**
         * Page where crawling begins. A URL without a scheme is treated as `https://`.
         */
        url: string;

        /**
         * Limits and filters for page discovery.
         */
        controls?: StartURL.Controls;
      }

      export namespace StartURL {
        /**
         * Limits and filters for page discovery.
         */
        export interface Controls {
          /**
           * Pages to skip entirely, even when they match `follow` or `scrape`.
           */
          exclude?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;

          /**
           * Links to follow from each page. Follows all links when omitted.
           */
          follow?: Array<
            Controls.CrawlRegexMatcher | Controls.CrawlPaginationMatcher | Controls.CrawlProductMatcher
          >;

          /**
           * Follow links to subdomains.
           */
          followSubdomains?: boolean;

          /**
           * Only follow pages in these languages, or `same_as_start_url` to match the start
           * page. Follows all when omitted.
           */
          languages?:
            | 'same_as_start_url'
            | Array<
                | 'am'
                | 'ar'
                | 'az'
                | 'be'
                | 'bg'
                | 'bn'
                | 'ca'
                | 'ceb'
                | 'cs'
                | 'cy'
                | 'da'
                | 'de'
                | 'el'
                | 'en'
                | 'es'
                | 'et'
                | 'eu'
                | 'fa'
                | 'fi'
                | 'fr'
                | 'gu'
                | 'ha'
                | 'haw'
                | 'he'
                | 'hi'
                | 'hr'
                | 'hu'
                | 'hy'
                | 'id'
                | 'is'
                | 'it'
                | 'ja'
                | 'ka'
                | 'kk'
                | 'kn'
                | 'ko'
                | 'ku'
                | 'ky'
                | 'lo'
                | 'lt'
                | 'lv'
                | 'mk'
                | 'ml'
                | 'mn'
                | 'mr'
                | 'ms'
                | 'ne'
                | 'nl'
                | 'no'
                | 'or'
                | 'pa'
                | 'pl'
                | 'ps'
                | 'pt'
                | 'ro'
                | 'ru'
                | 'sk'
                | 'sl'
                | 'so'
                | 'sq'
                | 'sr'
                | 'sv'
                | 'sw'
                | 'ta'
                | 'te'
                | 'th'
                | 'tl'
                | 'tr'
                | 'uk'
                | 'ur'
                | 'uz'
                | 'vi'
                | 'yo'
                | 'zh'
              >;

          /**
           * Maximum link depth, where the start page is depth `0`. No limit when omitted.
           */
          maxDepth?: number;

          /**
           * Maximum number of pages to fetch, up to 100,000. Credits are reserved for this
           * many pages, and unused ones are refunded.
           */
          maxUrls?: number;

          /**
           * Pages to return in the results. Returns every page when omitted.
           */
          scrape?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;
        }

        export namespace Controls {
          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * More pages of a paginated list, such as page 2 of a catalog.
           */
          export interface CrawlPaginationMatcher {
            /**
             * Match the further pages of a paginated list.
             */
            kind: 'pagination';
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }
        }
      }

      /**
       * Scrape every page in a domain's sitemap. Links on those pages are not followed.
       */
      export interface Sitemap {
        /**
         * Domain whose sitemap lists the pages to scrape. A full URL is reduced to its
         * domain.
         */
        domain: string;

        /**
         * Scrape the URLs in the domain's sitemap.
         */
        type: 'sitemap';

        /**
         * Limits and filters for the sitemap URLs.
         */
        controls?: Sitemap.Controls;
      }

      export namespace Sitemap {
        /**
         * Limits and filters for the sitemap URLs.
         */
        export interface Controls {
          /**
           * Sitemap pages to skip, even when they match `scrape`.
           */
          exclude?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;

          /**
           * Skip sitemap URLs that contain these path fragments, on top of `scrape` and
           * `exclude`. `[]` keeps every URL.
           */
          excludePaths?: Array<string>;

          /**
           * Maximum number of pages to fetch, up to 100,000. Credits are reserved for this
           * many pages, and unused ones are refunded.
           */
          maxUrls?: number;

          /**
           * Sitemap pages to return in the results. Returns every listed page when omitted.
           */
          scrape?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;
        }

        export namespace Controls {
          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }
        }
      }

      /**
       * Options for Markdown output.
       */
      export interface Options {
        /**
         * Country to fetch from, as an ISO 3166-1 alpha-2 code.
         */
        country?:
          | 'ad'
          | 'ae'
          | 'af'
          | 'ag'
          | 'ai'
          | 'al'
          | 'am'
          | 'ao'
          | 'ar'
          | 'at'
          | 'au'
          | 'aw'
          | 'az'
          | 'ba'
          | 'bb'
          | 'bd'
          | 'be'
          | 'bf'
          | 'bg'
          | 'bh'
          | 'bi'
          | 'bj'
          | 'bm'
          | 'bn'
          | 'bo'
          | 'bq'
          | 'br'
          | 'bs'
          | 'bw'
          | 'by'
          | 'bz'
          | 'ca'
          | 'cd'
          | 'cf'
          | 'cg'
          | 'ch'
          | 'ci'
          | 'cl'
          | 'cm'
          | 'cn'
          | 'co'
          | 'cr'
          | 'cv'
          | 'cw'
          | 'cy'
          | 'cz'
          | 'de'
          | 'dj'
          | 'dk'
          | 'dm'
          | 'do'
          | 'dz'
          | 'ec'
          | 'ee'
          | 'eg'
          | 'es'
          | 'et'
          | 'fi'
          | 'fj'
          | 'fr'
          | 'ga'
          | 'gb'
          | 'gd'
          | 'ge'
          | 'gf'
          | 'gg'
          | 'gh'
          | 'gm'
          | 'gn'
          | 'gp'
          | 'gq'
          | 'gr'
          | 'gt'
          | 'gu'
          | 'gw'
          | 'gy'
          | 'hk'
          | 'hn'
          | 'hr'
          | 'ht'
          | 'hu'
          | 'id'
          | 'ie'
          | 'il'
          | 'im'
          | 'in'
          | 'iq'
          | 'ir'
          | 'is'
          | 'it'
          | 'je'
          | 'jm'
          | 'jo'
          | 'jp'
          | 'ke'
          | 'kg'
          | 'kh'
          | 'kn'
          | 'kr'
          | 'kw'
          | 'ky'
          | 'kz'
          | 'la'
          | 'lb'
          | 'lc'
          | 'lk'
          | 'lr'
          | 'ls'
          | 'lt'
          | 'lu'
          | 'lv'
          | 'ly'
          | 'ma'
          | 'mc'
          | 'md'
          | 'me'
          | 'mf'
          | 'mg'
          | 'mk'
          | 'ml'
          | 'mm'
          | 'mn'
          | 'mo'
          | 'mq'
          | 'mr'
          | 'mt'
          | 'mu'
          | 'mv'
          | 'mw'
          | 'mx'
          | 'my'
          | 'mz'
          | 'na'
          | 'nc'
          | 'ne'
          | 'ng'
          | 'ni'
          | 'nl'
          | 'no'
          | 'np'
          | 'nz'
          | 'om'
          | 'pa'
          | 'pe'
          | 'pf'
          | 'pg'
          | 'ph'
          | 'pk'
          | 'pl'
          | 'pr'
          | 'ps'
          | 'pt'
          | 'py'
          | 'qa'
          | 're'
          | 'ro'
          | 'rs'
          | 'ru'
          | 'rw'
          | 'sa'
          | 'sc'
          | 'sd'
          | 'se'
          | 'sg'
          | 'si'
          | 'sk'
          | 'sl'
          | 'sm'
          | 'sn'
          | 'so'
          | 'sr'
          | 'ss'
          | 'st'
          | 'sv'
          | 'sx'
          | 'sy'
          | 'sz'
          | 'tc'
          | 'td'
          | 'tg'
          | 'th'
          | 'tj'
          | 'tl'
          | 'tm'
          | 'tn'
          | 'tr'
          | 'tt'
          | 'tw'
          | 'tz'
          | 'ua'
          | 'ug'
          | 'us'
          | 'uy'
          | 'uz'
          | 'vc'
          | 've'
          | 'vg'
          | 'vi'
          | 'vn'
          | 'ye'
          | 'yt'
          | 'za'
          | 'zm'
          | 'zw';

        /**
         * Remove elements matching these CSS selectors. Applied after `includeSelectors`,
         * so an element matching both is removed.
         */
        excludeSelectors?: Array<string> | null;

        /**
         * Also return each page's HTML in `html`.
         */
        includeHTML?: boolean;

        /**
         * Include image references in the Markdown (`html-conversion` only).
         */
        includeImages?: boolean;

        /**
         * Include links in the Markdown (`html-conversion` only).
         */
        includeLinks?: boolean;

        /**
         * Keep only elements matching these CSS selectors. Filtered pages ignore
         * `maxAgeMs`.
         */
        includeSelectors?: Array<string> | null;

        /**
         * Maximum cache age in milliseconds. Defaults to 3 days (259200000 ms). Maximum: 1
         * year (31536000000 ms). `0` fetches fresh.
         */
        maxAgeMs?: number | null;

        /**
         * Whether to parse PDFs and which pages to read.
         */
        pdf?: Options.Pdf;

        /**
         * Wait for CSS animations to finish before extracting, on browser-rendered pages.
         */
        settleAnimations?: boolean;

        /**
         * Shorten inline base64 image data (`html-conversion` only).
         */
        shortenBase64Images?: boolean;

        /**
         * Where to get the Markdown, in order of preference. `html-conversion` converts
         * the page; `markdown-direct` uses Markdown the site publishes.
         */
        sourcePreference?: Array<'html-conversion' | 'markdown-direct'>;

        /**
         * Return the main content without navigation or footers.
         */
        useMainContentOnly?: boolean;

        /**
         * How long to wait after initial page load, in milliseconds. `0` waits 500 ms.
         */
        waitForMs?: number;
      }

      export namespace Options {
        /**
         * Whether to parse PDFs and which pages to read.
         */
        export interface Pdf {
          /**
           * Last page to parse. Defaults to the end of the document.
           */
          end?: number;

          /**
           * Read scanned PDF pages with OCR. Pages that already have text are kept as is.
           */
          ocr?: boolean;

          /**
           * Parse PDF URLs. When false, PDFs fail with `PDF_SKIPPED`.
           */
          shouldParse?: boolean;

          /**
           * First page to parse, starting at 1.
           */
          start?: number;
        }
      }
    }

    /**
     * @deprecated Crawl pages and return HTML.
     */
    export interface HTML {
      /**
       * Return page content as HTML.
       */
      format: 'html';

      /**
       * How to find pages to crawl.
       */
      source: HTML.StartURL | HTML.Sitemap;

      /**
       * Options for HTML output.
       */
      options?: HTML.Options;
    }

    export namespace HTML {
      /**
       * Discover pages by following links from one URL.
       */
      export interface StartURL {
        /**
         * Follow links from one URL.
         */
        type: 'start_url';

        /**
         * Page where crawling begins. A URL without a scheme is treated as `https://`.
         */
        url: string;

        /**
         * Limits and filters for page discovery.
         */
        controls?: StartURL.Controls;
      }

      export namespace StartURL {
        /**
         * Limits and filters for page discovery.
         */
        export interface Controls {
          /**
           * Pages to skip entirely, even when they match `follow` or `scrape`.
           */
          exclude?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;

          /**
           * Links to follow from each page. Follows all links when omitted.
           */
          follow?: Array<
            Controls.CrawlRegexMatcher | Controls.CrawlPaginationMatcher | Controls.CrawlProductMatcher
          >;

          /**
           * Follow links to subdomains.
           */
          followSubdomains?: boolean;

          /**
           * Only follow pages in these languages, or `same_as_start_url` to match the start
           * page. Follows all when omitted.
           */
          languages?:
            | 'same_as_start_url'
            | Array<
                | 'am'
                | 'ar'
                | 'az'
                | 'be'
                | 'bg'
                | 'bn'
                | 'ca'
                | 'ceb'
                | 'cs'
                | 'cy'
                | 'da'
                | 'de'
                | 'el'
                | 'en'
                | 'es'
                | 'et'
                | 'eu'
                | 'fa'
                | 'fi'
                | 'fr'
                | 'gu'
                | 'ha'
                | 'haw'
                | 'he'
                | 'hi'
                | 'hr'
                | 'hu'
                | 'hy'
                | 'id'
                | 'is'
                | 'it'
                | 'ja'
                | 'ka'
                | 'kk'
                | 'kn'
                | 'ko'
                | 'ku'
                | 'ky'
                | 'lo'
                | 'lt'
                | 'lv'
                | 'mk'
                | 'ml'
                | 'mn'
                | 'mr'
                | 'ms'
                | 'ne'
                | 'nl'
                | 'no'
                | 'or'
                | 'pa'
                | 'pl'
                | 'ps'
                | 'pt'
                | 'ro'
                | 'ru'
                | 'sk'
                | 'sl'
                | 'so'
                | 'sq'
                | 'sr'
                | 'sv'
                | 'sw'
                | 'ta'
                | 'te'
                | 'th'
                | 'tl'
                | 'tr'
                | 'uk'
                | 'ur'
                | 'uz'
                | 'vi'
                | 'yo'
                | 'zh'
              >;

          /**
           * Maximum link depth, where the start page is depth `0`. No limit when omitted.
           */
          maxDepth?: number;

          /**
           * Maximum number of pages to fetch, up to 100,000. Credits are reserved for this
           * many pages, and unused ones are refunded.
           */
          maxUrls?: number;

          /**
           * Pages to return in the results. Returns every page when omitted.
           */
          scrape?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;
        }

        export namespace Controls {
          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * More pages of a paginated list, such as page 2 of a catalog.
           */
          export interface CrawlPaginationMatcher {
            /**
             * Match the further pages of a paginated list.
             */
            kind: 'pagination';
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }
        }
      }

      /**
       * Scrape every page in a domain's sitemap. Links on those pages are not followed.
       */
      export interface Sitemap {
        /**
         * Domain whose sitemap lists the pages to scrape. A full URL is reduced to its
         * domain.
         */
        domain: string;

        /**
         * Scrape the URLs in the domain's sitemap.
         */
        type: 'sitemap';

        /**
         * Limits and filters for the sitemap URLs.
         */
        controls?: Sitemap.Controls;
      }

      export namespace Sitemap {
        /**
         * Limits and filters for the sitemap URLs.
         */
        export interface Controls {
          /**
           * Sitemap pages to skip, even when they match `scrape`.
           */
          exclude?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;

          /**
           * Skip sitemap URLs that contain these path fragments, on top of `scrape` and
           * `exclude`. `[]` keeps every URL.
           */
          excludePaths?: Array<string>;

          /**
           * Maximum number of pages to fetch, up to 100,000. Credits are reserved for this
           * many pages, and unused ones are refunded.
           */
          maxUrls?: number;

          /**
           * Sitemap pages to return in the results. Returns every listed page when omitted.
           */
          scrape?: Array<Controls.CrawlRegexMatcher | Controls.CrawlProductMatcher>;
        }

        export namespace Controls {
          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }

          /**
           * Pages whose URL matches a regex pattern.
           */
          export interface CrawlRegexMatcher {
            /**
             * Match pages by URL pattern.
             */
            kind: 'regex';

            /**
             * Regular expression matched against the page URL.
             */
            pattern: string;
          }

          /**
           * Product detail pages.
           */
          export interface CrawlProductMatcher {
            /**
             * Match product detail pages.
             */
            kind: 'product';
          }
        }
      }

      /**
       * Options for HTML output.
       */
      export interface Options {
        /**
         * Country to fetch from, as an ISO 3166-1 alpha-2 code.
         */
        country?:
          | 'ad'
          | 'ae'
          | 'af'
          | 'ag'
          | 'ai'
          | 'al'
          | 'am'
          | 'ao'
          | 'ar'
          | 'at'
          | 'au'
          | 'aw'
          | 'az'
          | 'ba'
          | 'bb'
          | 'bd'
          | 'be'
          | 'bf'
          | 'bg'
          | 'bh'
          | 'bi'
          | 'bj'
          | 'bm'
          | 'bn'
          | 'bo'
          | 'bq'
          | 'br'
          | 'bs'
          | 'bw'
          | 'by'
          | 'bz'
          | 'ca'
          | 'cd'
          | 'cf'
          | 'cg'
          | 'ch'
          | 'ci'
          | 'cl'
          | 'cm'
          | 'cn'
          | 'co'
          | 'cr'
          | 'cv'
          | 'cw'
          | 'cy'
          | 'cz'
          | 'de'
          | 'dj'
          | 'dk'
          | 'dm'
          | 'do'
          | 'dz'
          | 'ec'
          | 'ee'
          | 'eg'
          | 'es'
          | 'et'
          | 'fi'
          | 'fj'
          | 'fr'
          | 'ga'
          | 'gb'
          | 'gd'
          | 'ge'
          | 'gf'
          | 'gg'
          | 'gh'
          | 'gm'
          | 'gn'
          | 'gp'
          | 'gq'
          | 'gr'
          | 'gt'
          | 'gu'
          | 'gw'
          | 'gy'
          | 'hk'
          | 'hn'
          | 'hr'
          | 'ht'
          | 'hu'
          | 'id'
          | 'ie'
          | 'il'
          | 'im'
          | 'in'
          | 'iq'
          | 'ir'
          | 'is'
          | 'it'
          | 'je'
          | 'jm'
          | 'jo'
          | 'jp'
          | 'ke'
          | 'kg'
          | 'kh'
          | 'kn'
          | 'kr'
          | 'kw'
          | 'ky'
          | 'kz'
          | 'la'
          | 'lb'
          | 'lc'
          | 'lk'
          | 'lr'
          | 'ls'
          | 'lt'
          | 'lu'
          | 'lv'
          | 'ly'
          | 'ma'
          | 'mc'
          | 'md'
          | 'me'
          | 'mf'
          | 'mg'
          | 'mk'
          | 'ml'
          | 'mm'
          | 'mn'
          | 'mo'
          | 'mq'
          | 'mr'
          | 'mt'
          | 'mu'
          | 'mv'
          | 'mw'
          | 'mx'
          | 'my'
          | 'mz'
          | 'na'
          | 'nc'
          | 'ne'
          | 'ng'
          | 'ni'
          | 'nl'
          | 'no'
          | 'np'
          | 'nz'
          | 'om'
          | 'pa'
          | 'pe'
          | 'pf'
          | 'pg'
          | 'ph'
          | 'pk'
          | 'pl'
          | 'pr'
          | 'ps'
          | 'pt'
          | 'py'
          | 'qa'
          | 're'
          | 'ro'
          | 'rs'
          | 'ru'
          | 'rw'
          | 'sa'
          | 'sc'
          | 'sd'
          | 'se'
          | 'sg'
          | 'si'
          | 'sk'
          | 'sl'
          | 'sm'
          | 'sn'
          | 'so'
          | 'sr'
          | 'ss'
          | 'st'
          | 'sv'
          | 'sx'
          | 'sy'
          | 'sz'
          | 'tc'
          | 'td'
          | 'tg'
          | 'th'
          | 'tj'
          | 'tl'
          | 'tm'
          | 'tn'
          | 'tr'
          | 'tt'
          | 'tw'
          | 'tz'
          | 'ua'
          | 'ug'
          | 'us'
          | 'uy'
          | 'uz'
          | 'vc'
          | 've'
          | 'vg'
          | 'vi'
          | 'vn'
          | 'ye'
          | 'yt'
          | 'za'
          | 'zm'
          | 'zw';

        /**
         * Remove elements matching these CSS selectors. Applied after `includeSelectors`,
         * so an element matching both is removed.
         */
        excludeSelectors?: Array<string> | null;

        /**
         * Keep only elements matching these CSS selectors. Filtered pages ignore
         * `maxAgeMs`.
         */
        includeSelectors?: Array<string> | null;

        /**
         * Maximum cache age in milliseconds. Defaults to 3 days (259200000 ms). Maximum: 1
         * year (31536000000 ms). `0` fetches fresh.
         */
        maxAgeMs?: number | null;

        /**
         * Whether to parse PDFs and which pages to read.
         */
        pdf?: Options.Pdf;

        /**
         * Wait for CSS animations to finish before extracting, on browser-rendered pages.
         */
        settleAnimations?: boolean;

        /**
         * Return the main content without navigation or footers.
         */
        useMainContentOnly?: boolean;

        /**
         * How long to wait after initial page load, in milliseconds. `0` waits 500 ms.
         */
        waitForMs?: number;
      }

      export namespace Options {
        /**
         * Whether to parse PDFs and which pages to read.
         */
        export interface Pdf {
          /**
           * Last page to parse. Defaults to the end of the document.
           */
          end?: number;

          /**
           * Read scanned PDF pages with OCR. Pages that already have text are kept as is.
           */
          ocr?: boolean;

          /**
           * Parse PDF URLs. When false, PDFs fail with `PDF_SKIPPED`.
           */
          shouldParse?: boolean;

          /**
           * First page to parse, starting at 1.
           */
          start?: number;
        }
      }
    }
  }

  /**
   * Webhook to notify when the batch finishes. Pass `retry: {}` for automatic
   * retries, or omit `retry` for a single attempt.
   */
  export interface Webhook {
    /**
     * Public HTTP or HTTPS URL that receives the `batch.completed`, `batch.failed`, or
     * `batch.cancelled` event.
     */
    url: string;

    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: WebhooksAPI.RetryConfig;
  }
}

export declare namespace Batch {
  export {
    type Storage as Storage,
    type PageErrorCount as PageErrorCount,
    type Failure as Failure,
    type CrawlControls as CrawlControls,
    type Intake as Intake,
    type BatchRetrieveResponse as BatchRetrieveResponse,
    type BatchListResponse as BatchListResponse,
    type BatchDeleteResponse as BatchDeleteResponse,
    type BatchCancelResponse as BatchCancelResponse,
    type BatchClearStorageResponse as BatchClearStorageResponse,
    type BatchGetResultsResponse as BatchGetResultsResponse,
    type BatchSetStorageResponse as BatchSetStorageResponse,
    type BatchSubmitResponse as BatchSubmitResponse,
    type BatchListParams as BatchListParams,
    type BatchGetResultsParams as BatchGetResultsParams,
    type BatchSetStorageParams as BatchSetStorageParams,
    type BatchSubmitParams as BatchSubmitParams,
  };
}
