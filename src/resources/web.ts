// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Web extends APIResource {
  /**
   * Ask anything and get a researched answer in the exact JSON shape you want, with
   * sources. Draws on the live web, 1 billion people, and 100 million companies.
   *
   * @example
   * ```ts
   * const response = await client.web.answers({
   *   task: 'Find the pricing page URL and plan names for context.dev.',
   *   json_format: {
   *     pricing_page_url: '',
   *     plans: [{ name: '' }],
   *   },
   *   mode: 'fast',
   * });
   * ```
   */
  answers(body: WebAnswersParams, options?: RequestOptions): APIPromise<WebAnswersResponse> {
    return this._client.post('/web/answers', { body, ...options });
  }

  /**
   * Find a company's direct competitors in one call, each with a confidence level
   * and the search results behind it.
   *
   * @example
   * ```ts
   * const response = await client.web.extractCompetitors({
   *   domain: 'xxx',
   * });
   * ```
   */
  extractCompetitors(
    query: WebExtractCompetitorsParams,
    options?: RequestOptions,
  ): APIPromise<WebExtractCompetitorsResponse> {
    return this._client.get('/web/competitors', { query, ...options });
  }

  /**
   * Turn any website into a design system: colors, typography, spacing, shadows,
   * buttons, cards, and font files, with ready-to-use CSS.
   *
   * @deprecated Use client.brand.lookup() instead.
   */
  extractStyleguide(
    query: WebExtractStyleguideParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebExtractStyleguideResponse> {
    return this._client.get('/web/styleguide', { query, ...options });
  }

  /**
   * Map up to 100,000 URLs on a site in one call, with titles, descriptions,
   * keywords, and language. Filter by regex or rank by topic.
   *
   * Newly discovered URLs can lack metadata.
   *
   * @example
   * ```ts
   * const response = await client.web.mapUrls({
   *   domain: 'stripe.com',
   * });
   * ```
   */
  mapUrls(query: WebMapURLsParams, options?: RequestOptions): APIPromise<WebMapURLsResponse> {
    return this._client.get('/web/urls', { query, ...options });
  }

  /**
   * Get HTML, Markdown, screenshots, images, bytes, and structured fields in one
   * request. PDFs, DOCX, Excel, and 40+ other file types supported.
   *
   * Basic HTML and Markdown scrapes work without an API key, with rate limits.
   *
   * If a browser action fails or is skipped, the server still returns and bills for
   * any requested `formats.html` or `formats.screenshot` capture it can deliver.
   * Normal burst pricing applies. Check `isPartial` and `actionsApplied` to confirm
   * what ran. Even without a capture, the same charge applies if any step failed and
   * a `perform` step was applied or failed. On timeout, the same charge applies if a
   * `perform` step was applied or failed, or a browser request containing one was
   * still in flight. If the browser reports a page or action failure and no attempt
   * captures the page, the same charge applies when the API cancels another attempt
   * containing a `perform`, even before that step starts.
   *
   * @example
   * ```ts
   * const response = await client.web.scrape({
   *   url: 'https://example.com',
   *   formats: { markdown: true },
   * });
   * ```
   */
  scrape(body: WebScrapeParams, options?: RequestOptions): APIPromise<WebScrapeResponse> {
    return this._client.post('/web/scrape', { body, ...options });
  }

  /**
   * Screenshot any website: its home page, a page type such as pricing, or an exact
   * URL. Capture the viewport, a slice, or the full page.
   *
   * @example
   * ```ts
   * const response = await client.web.screenshot();
   * ```
   */
  screenshot(
    query: WebScreenshotParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<WebScreenshotResponse> {
    return this._client.get('/web/screenshot', { query, ...options });
  }

  /**
   * Search the entire internet and get ranked results, with full-page Markdown or
   * just the passages that match your query. Filter by domain, freshness, country,
   * and language.
   *
   * Basic searches work without an API key, with rate limits. Markdown and
   * highlights need an API key.
   *
   * @deprecated Use client.search() instead.
   */
  search(body: WebSearchParams, options?: RequestOptions): APIPromise<WebSearchResponse> {
    return this._client.post('/web/search', { body, ...options });
  }

  /**
   * Give it one URL and get up to 500 pages back as clean Markdown. Control the
   * crawl by depth, path, and subdomain. Need more? Batches crawl up to 100,000.
   *
   * @example
   * ```ts
   * const response = await client.web.webCrawlMd({
   *   url: 'https://example.com',
   *   maxPages: 10,
   * });
   * ```
   */
  webCrawlMd(body: WebWebCrawlMdParams, options?: RequestOptions): APIPromise<WebWebCrawlMdResponse> {
    return this._client.post('/web/crawl', { body, ...options });
  }
}

export interface WebAnswersResponse {
  /**
   * The answer, in the shape of `json_format`.
   */
  json_content: { [key: string]: unknown };

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * URLs of the pages and company or person records read for the answer, then URLs
   * cited in it.
   */
  sources: Array<string>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebAnswersResponse.KeyMetadata;

  /**
   * `true` when the answer is incomplete: time ran out, or a list item has no
   * researched values.
   */
  partial?: boolean;
}

export namespace WebAnswersResponse {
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

export interface WebExtractCompetitorsResponse {
  /**
   * Direct competitors, ordered by relevance and confidence.
   */
  competitors: Array<WebExtractCompetitorsResponse.Competitor>;

  /**
   * Normalized domain from the request.
   */
  domain: string;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Always `ok` on success.
   */
  status: 'ok';

  /**
   * Profile of the requested company, inferred from its website.
   */
  target: WebExtractCompetitorsResponse.Target;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebExtractCompetitorsResponse.KeyMetadata;

  /**
   * `true` when time ran out with `return-partial`, so only the results that
   * finished are included.
   */
  partial?: boolean;
}

export namespace WebExtractCompetitorsResponse {
  export interface Competitor {
    /**
     * Confidence that this company is a direct competitor.
     */
    confidence: 'high' | 'medium';

    /**
     * Short description of what the competitor offers.
     */
    description: string;

    /**
     * Competitor's official domain, normalized.
     */
    domain: string;

    /**
     * Competitor company or product name.
     */
    name: string;

    /**
     * Search result URLs used as evidence for this competitor.
     */
    sourceUrls: Array<string>;

    /**
     * Competitor's website URL.
     */
    url: string;
  }

  /**
   * Profile of the requested company, inferred from its website.
   */
  export interface Target {
    /**
     * Company or product name, inferred from its website.
     */
    companyName: string;

    /**
     * Product category or market the company operates in.
     */
    field: string;

    /**
     * One-sentence summary of what the company sells and who it serves.
     */
    fieldDescription: string;

    /**
     * Website URL that was analyzed.
     */
    websiteUrl: string;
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

export interface WebExtractStyleguideResponse {
  /**
   * Cache status of this response.
   */
  cache_metadata: WebExtractStyleguideResponse.CacheMetadata;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * HTTP status code, repeated in the body.
   */
  code?: number;

  /**
   * Normalized domain that was analyzed.
   */
  domain?: string;

  /**
   * `loaded`, or `still-loading` when capture ended before the page finished
   * loading.
   */
  finalDOMState?: 'loaded' | 'still-loading';

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebExtractStyleguideResponse.KeyMetadata;

  /**
   * Always `ok` on success.
   */
  status?: string;

  /**
   * Design tokens and component styles extracted from the website.
   */
  styleguide?: WebExtractStyleguideResponse.Styleguide;
}

export namespace WebExtractStyleguideResponse {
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

  /**
   * Design tokens and component styles extracted from the website.
   */
  export interface Styleguide {
    /**
     * Core colors used on the website.
     */
    colors: Styleguide.Colors;

    /**
     * Styles for buttons and cards.
     */
    components: Styleguide.Components;

    /**
     * Spacing scale used on the website, from `xs` to `xl`.
     */
    elementSpacing: Styleguide.ElementSpacing;

    /**
     * Font files keyed by family name, as it appears in `fontFamily` and
     * `fontFallbacks`. Generic families are left out. Match style and weight against
     * `faces` to pick a file.
     */
    fontLinks: { [key: string]: Styleguide.FontLinks };

    /**
     * Whether the site's design is mainly light or dark.
     */
    mode: 'light' | 'dark';

    /**
     * Box shadow scale used on the website, from `sm` to `xl`, plus `inner`.
     */
    shadows: Styleguide.Shadows;

    /**
     * Text styles for headings and body text.
     */
    typography: Styleguide.Typography;
  }

  export namespace Styleguide {
    /**
     * Core colors used on the website.
     */
    export interface Colors {
      /**
       * Accent color, in hex.
       */
      accent: string;

      /**
       * Background color, in hex.
       */
      background: string;

      /**
       * Text color, in hex.
       */
      text: string;
    }

    /**
     * Styles for buttons and cards.
     */
    export interface Components {
      /**
       * Primary, secondary, and link button styles.
       */
      button: Components.Button;

      /**
       * Card style.
       */
      card?: Components.Card;
    }

    export namespace Components {
      /**
       * Primary, secondary, and link button styles.
       */
      export interface Button {
        link?: Button.Link;

        primary?: Button.Primary;

        secondary?: Button.Secondary;
      }

      export namespace Button {
        export interface Link {
          backgroundColor: string;

          /**
           * Border color in hex: `#RRGGBB`, or `#RRGGBBAA` when the border is translucent.
           */
          borderColor: string;

          borderRadius: string;

          borderStyle: string;

          borderWidth: string;

          /**
           * Computed `box-shadow`, with layers separated by commas.
           */
          boxShadow: string;

          color: string;

          /**
           * Ready-to-use CSS declarations for this style.
           */
          css: string;

          fontSize: string;

          fontWeight: number;

          /**
           * Minimum height as a CSS length, usually in pixels.
           */
          minHeight: string;

          /**
           * Minimum width as a CSS length, usually in pixels.
           */
          minWidth: string;

          padding: string;

          textDecoration: string;

          /**
           * Full font stack from the computed `font-family`, in order.
           */
          fontFallbacks?: Array<string>;

          /**
           * Button typeface, the first entry in `fontFallbacks`.
           */
          fontFamily?: string;

          /**
           * Underline color in hex, when it differs from the text color.
           */
          textDecorationColor?: string;
        }

        export interface Primary {
          backgroundColor: string;

          /**
           * Border color in hex: `#RRGGBB`, or `#RRGGBBAA` when the border is translucent.
           */
          borderColor: string;

          borderRadius: string;

          borderStyle: string;

          borderWidth: string;

          /**
           * Computed `box-shadow`, with layers separated by commas.
           */
          boxShadow: string;

          color: string;

          /**
           * Ready-to-use CSS declarations for this style.
           */
          css: string;

          fontSize: string;

          fontWeight: number;

          /**
           * Minimum height as a CSS length, usually in pixels.
           */
          minHeight: string;

          /**
           * Minimum width as a CSS length, usually in pixels.
           */
          minWidth: string;

          padding: string;

          textDecoration: string;

          /**
           * Full font stack from the computed `font-family`, in order.
           */
          fontFallbacks?: Array<string>;

          /**
           * Button typeface, the first entry in `fontFallbacks`.
           */
          fontFamily?: string;

          /**
           * Underline color in hex, when it differs from the text color.
           */
          textDecorationColor?: string;
        }

        export interface Secondary {
          backgroundColor: string;

          /**
           * Border color in hex: `#RRGGBB`, or `#RRGGBBAA` when the border is translucent.
           */
          borderColor: string;

          borderRadius: string;

          borderStyle: string;

          borderWidth: string;

          /**
           * Computed `box-shadow`, with layers separated by commas.
           */
          boxShadow: string;

          color: string;

          /**
           * Ready-to-use CSS declarations for this style.
           */
          css: string;

          fontSize: string;

          fontWeight: number;

          /**
           * Minimum height as a CSS length, usually in pixels.
           */
          minHeight: string;

          /**
           * Minimum width as a CSS length, usually in pixels.
           */
          minWidth: string;

          padding: string;

          textDecoration: string;

          /**
           * Full font stack from the computed `font-family`, in order.
           */
          fontFallbacks?: Array<string>;

          /**
           * Button typeface, the first entry in `fontFallbacks`.
           */
          fontFamily?: string;

          /**
           * Underline color in hex, when it differs from the text color.
           */
          textDecorationColor?: string;
        }
      }

      /**
       * Card style.
       */
      export interface Card {
        backgroundColor: string;

        /**
         * Border color in hex: `#RRGGBB`, or `#RRGGBBAA` when the border is translucent.
         */
        borderColor: string;

        borderRadius: string;

        borderStyle: string;

        borderWidth: string;

        boxShadow: string;

        /**
         * Ready-to-use CSS declarations for this style.
         */
        css: string;

        padding: string;

        textColor: string;
      }
    }

    /**
     * Spacing scale used on the website, from `xs` to `xl`.
     */
    export interface ElementSpacing {
      lg: string;

      md: string;

      sm: string;

      xl: string;

      xs: string;
    }

    export interface FontLinks {
      /**
       * `google` for Google Fonts, `custom` for any other font source.
       */
      type: 'google' | 'custom';

      /**
       * Google Fonts category, such as `sans-serif`, `serif`, `monospace`, `display`, or
       * `handwriting`. Omitted for custom fonts when unknown.
       */
      category?: string;

      /**
       * Human-readable family name: the `fontLinks` key for custom fonts, or the
       * official Google Fonts name for Google fonts.
       */
      displayName?: string;

      /**
       * Font faces found for this family, one per style, weight, and Unicode subset.
       */
      faces?: Array<FontLinks.Face>;

      /**
       * @deprecated Deprecated upright font lookup keyed by weight string. A variable
       * font can map several standard weight keys to the same URL; faces retains its
       * actual weight range.
       */
      files?: { [key: string]: string };
    }

    export namespace FontLinks {
      export interface Face {
        /**
         * CSS `font-style` descriptor: `normal`, `italic`, or `oblique`, with an optional
         * angle or angle range such as `oblique 10deg 20deg`.
         */
        style: string;

        /**
         * URL of the font file, or an inline data URL.
         */
        url: string;

        /**
         * CSS `font-weight` descriptor. A variable font can have a range such as
         * `300 500`, which covers every weight in between with one file.
         */
        weight: string;

        /**
         * CSS `unicode-range` descriptor.
         */
        unicodeRange?: string;

        /**
         * CSS `font-width` or `font-stretch` descriptor.
         */
        width?: string;
      }
    }

    /**
     * Box shadow scale used on the website, from `sm` to `xl`, plus `inner`.
     */
    export interface Shadows {
      inner: string;

      lg: string;

      md: string;

      sm: string;

      xl: string;
    }

    /**
     * Text styles for headings and body text.
     */
    export interface Typography {
      /**
       * Styles for `h1` through `h4` headings.
       */
      headings: Typography.Headings;

      p?: Typography.P;
    }

    export namespace Typography {
      /**
       * Styles for `h1` through `h4` headings.
       */
      export interface Headings {
        h1?: Headings.H1;

        h2?: Headings.H2;

        h3?: Headings.H3;

        h4?: Headings.H4;
      }

      export namespace Headings {
        export interface H1 {
          /**
           * Full font stack from the computed `font-family`, in order.
           */
          fontFallbacks: Array<string>;

          /**
           * First font in the stack.
           */
          fontFamily: string;

          fontSize: string;

          fontWeight: number;

          letterSpacing: string;

          lineHeight: string;
        }

        export interface H2 {
          /**
           * Full font stack from the computed `font-family`, in order.
           */
          fontFallbacks: Array<string>;

          /**
           * First font in the stack.
           */
          fontFamily: string;

          fontSize: string;

          fontWeight: number;

          letterSpacing: string;

          lineHeight: string;
        }

        export interface H3 {
          /**
           * Full font stack from the computed `font-family`, in order.
           */
          fontFallbacks: Array<string>;

          /**
           * First font in the stack.
           */
          fontFamily: string;

          fontSize: string;

          fontWeight: number;

          letterSpacing: string;

          lineHeight: string;
        }

        export interface H4 {
          /**
           * Full font stack from the computed `font-family`, in order.
           */
          fontFallbacks: Array<string>;

          /**
           * First font in the stack.
           */
          fontFamily: string;

          fontSize: string;

          fontWeight: number;

          letterSpacing: string;

          lineHeight: string;
        }
      }

      export interface P {
        /**
         * Full font stack from the computed `font-family`, in order.
         */
        fontFallbacks: Array<string>;

        /**
         * First font in the stack.
         */
        fontFamily: string;

        fontSize: string;

        fontWeight: number;

        letterSpacing: string;

        lineHeight: string;
      }
    }
  }
}

export interface WebMapURLsResponse {
  /**
   * Cache status of this response.
   */
  cache_metadata: WebMapURLsResponse.CacheMetadata;

  /**
   * Normalized domain that was mapped.
   */
  domain: string;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Always `true` on success.
   */
  success: true;

  /**
   * URLs found on the domain, with page metadata when available.
   */
  urls: Array<WebMapURLsResponse.URL>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebMapURLsResponse.KeyMetadata;

  /**
   * `true` when time ran out with `return-partial`, so only the results that
   * finished are included.
   */
  partial?: boolean;
}

export namespace WebMapURLsResponse {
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

  export interface URL {
    /**
     * Page URL.
     */
    url: string;

    /**
     * Page description, when available.
     */
    description?: string;

    /**
     * Keywords from the page's `keywords` meta tag.
     */
    keywords?: Array<string>;

    /**
     * Page language, when available.
     */
    language?: string;

    /**
     * Page title, when available.
     */
    title?: string;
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

export interface WebScrapeResponse {
  /**
   * The original response body, untouched by waits, actions, and filters.
   */
  bytes: WebScrapeResponse.Bytes;

  /**
   * Cache status of this response.
   */
  cache_metadata: WebScrapeResponse.CacheMetadata;

  /**
   * Whether the page's content changed since your last scrape with the same content
   * options. If the page appears incomplete, `changes` can fail with
   * `INCOMPLETE_CONTENT` even when Markdown succeeds. The previous baseline is
   * preserved. Retry the scrape.
   */
  changes: WebScrapeResponse.Changes;

  /**
   * Excerpts that best match your query, in page order. `[Heading]` adds context;
   * `…` marks skipped text.
   */
  highlights: WebScrapeResponse.Highlights;

  /**
   * Rendered HTML of the page, after content filters.
   */
  html: WebScrapeResponse.HTML;

  /**
   * Images found on the page, after content filters. `[]` when there are none.
   */
  images: WebScrapeResponse.Images;

  /**
   * Object matching `jsonParams.schema`.
   */
  json: WebScrapeResponse.Json;

  /**
   * Page content as Markdown, after content filters.
   */
  markdown: WebScrapeResponse.Markdown;

  /**
   * Page metadata. Fields are omitted when not found.
   */
  metadata: WebScrapeResponse.Metadata;

  /**
   * Responses the page loaded from URLs matching `networkParams.urls`, in arrival
   * order. Up to 20, 2 MiB each.
   */
  network: WebScrapeResponse.Network;

  /**
   * Fields extracted by `parseParams`. Custom rules return each field after content
   * filters, with `null` when nothing matches (`[]` for `list` rules). Prebuilt
   * parsers return the record or lists described under `parseParams.parser`.
   */
  parsed: WebScrapeResponse.Parsed;

  /**
   * Product details found on the page.
   */
  product: WebScrapeResponse.Product;

  /**
   * Browser profile used for this scrape. `null` when no profile was requested.
   */
  profile: WebScrapeResponse.Profile | null;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Screenshot as a base64 image data URL.
   */
  screenshot: WebScrapeResponse.Screenshot;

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
  actionsApplied?: Array<WebScrapeResponse.ActionsApplied>;

  /**
   * `true` when at least one output succeeded and the request was incomplete. This
   * includes a capture returned after a failed or skipped action, even if all
   * requested formats succeeded. Absent otherwise.
   */
  isPartial?: true;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebScrapeResponse.KeyMetadata;
}

export namespace WebScrapeResponse {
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

export interface WebScreenshotResponse {
  /**
   * Cache status of this response.
   */
  cache_metadata: WebScreenshotResponse.CacheMetadata;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * HTTP status code, repeated in the body.
   */
  code?: number;

  /**
   * Normalized domain that was captured.
   */
  domain?: string;

  /**
   * `loaded`, or `still-loading` when capture ended before the page finished
   * loading.
   */
  finalDOMState?: 'loaded' | 'still-loading';

  /**
   * Height of the returned image, in pixels.
   */
  height?: number;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebScreenshotResponse.KeyMetadata;

  /**
   * URL of the screenshot image. A data URL instead when `zdr` is `enabled` or
   * `headers` are sent.
   */
  screenshot?: string;

  /**
   * Whether the image covers the viewport or the full page.
   */
  screenshotType?: 'viewport' | 'fullPage';

  /**
   * Always `ok` on success.
   */
  status?: string;

  /**
   * Width of the returned image, in pixels.
   */
  width?: number;
}

export namespace WebScreenshotResponse {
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

export interface WebSearchResponse {
  /**
   * Cache status of this response.
   */
  cache_metadata: WebSearchResponse.CacheMetadata;

  /**
   * The query you sent.
   */
  query: string;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  results: Array<WebSearchResponse.Result>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebSearchResponse.KeyMetadata;

  /**
   * `true` when time ran out with `return-partial`, so only the pages that finished
   * are included. Partial results are not cached.
   */
  partial?: boolean;
}

export namespace WebSearchResponse {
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

  export interface Result {
    /**
     * Snippet from the page. Empty string when no snippet is available.
     */
    description: string;

    /**
     * Highlights status and passages for this result.
     */
    highlights: Result.Highlights;

    /**
     * Markdown scrape status and content for this result.
     */
    markdown: Result.Markdown;

    /**
     * Publish date, in ISO 8601. `null` when unknown.
     */
    published_at: string | null;

    /**
     * How relevant the result is to the query.
     */
    relevance: 'high' | 'medium' | 'low';

    /**
     * Page title.
     */
    title: string;

    /**
     * Canonical result URL.
     */
    url: string;
  }

  export namespace Result {
    /**
     * Highlights status and passages for this result.
     */
    export interface Highlights {
      /**
       * Highlights outcome for this result. Check it before reading `highlights`.
       */
      code:
        | 'SUCCESS'
        | 'NOT_REQUESTED'
        | 'TIMEOUT'
        | 'CONTENT_TOO_LARGE'
        | 'WEBSITE_ACCESS_ERROR'
        | 'WEBSITE_BLOCKED'
        | 'WEBSITE_NOT_FOUND'
        | 'ERROR';

      /**
       * Passages relevant to the query, in page order. `null` unless
       * `highlightsOptions.enabled` is `true` and the page was read.
       */
      highlights: Array<string> | null;

      /**
       * Why this output is missing. Present only when `code` is a failure.
       */
      message?: string;
    }

    /**
     * Markdown scrape status and content for this result.
     */
    export interface Markdown {
      /**
       * Scrape outcome for this result. Check it before reading `markdown`.
       */
      code:
        | 'SUCCESS'
        | 'NOT_REQUESTED'
        | 'TIMEOUT'
        | 'CONTENT_TOO_LARGE'
        | 'WEBSITE_ACCESS_ERROR'
        | 'WEBSITE_BLOCKED'
        | 'WEBSITE_NOT_FOUND'
        | 'ERROR';

      /**
       * Page content as GitHub-flavored Markdown. `null` unless
       * `markdownOptions.enabled` is `true` and the scrape succeeded.
       */
      markdown: string | null;

      /**
       * `loaded`, or `still-loading` when capture ended before the page finished
       * loading.
       */
      finalDOMState?: 'loaded' | 'still-loading';

      /**
       * Why this output is missing. Present only when `code` is a failure.
       */
      message?: string;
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

export interface WebWebCrawlMdResponse {
  /**
   * Cache status of this response.
   */
  cache_metadata: WebWebCrawlMdResponse.CacheMetadata;

  metadata: WebWebCrawlMdResponse.Metadata;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  results: Array<WebWebCrawlMdResponse.Result>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: WebWebCrawlMdResponse.KeyMetadata;

  /**
   * `true` when time ran out with `return-partial`, so only the pages that finished
   * are included. Partial results are not cached.
   */
  partial?: boolean;
}

export namespace WebWebCrawlMdResponse {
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

  export interface Metadata {
    /**
     * Deepest link depth reached.
     */
    maxCrawlDepth: number;

    /**
     * Number of pages that failed.
     */
    numFailed: number;

    /**
     * Number of URLs skipped by your PDF and regex settings.
     */
    numSkipped: number;

    /**
     * Number of pages crawled successfully.
     */
    numSucceeded: number;

    /**
     * Number of URLs crawled.
     */
    numUrls: number;
  }

  export interface Result {
    /**
     * Page content as Markdown. Empty string when the page failed.
     */
    markdown: string;

    metadata: Result.Metadata;
  }

  export namespace Result {
    export interface Metadata {
      /**
       * Link depth from the start URL. `0` is the start URL, `1` is one link away.
       */
      crawlDepth: number;

      /**
       * URL that was scraped, after redirects. Same as `sourceUrl` when unknown.
       */
      finalUrl: string;

      /**
       * URL that was requested, before redirects.
       */
      sourceUrl: string;

      /**
       * HTTP status code of the page. `0` when the page could not be retrieved.
       */
      statusCode: number;

      /**
       * Whether the page was fetched and parsed.
       */
      success: boolean;

      /**
       * Page title. Empty string when unavailable.
       */
      title: string;

      /**
       * URL fetched for this page.
       */
      url: string;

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
       * Why the page failed, such as `WEBSITE_BLOCKED` (an anti-bot or access wall),
       * `WEBSITE_ACCESS_ERROR` (the page couldn't be read), or `NOT_FOUND`. Present only
       * when `success` is `false`.
       */
      error_code?: string;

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

export interface WebAnswersParams {
  /**
   * What to research, in plain language, up to 2000 characters. Add domains or URLs
   * to focus the research.
   */
  task: string;

  /**
   * Choose which sites the research can use.
   */
  controls?: WebAnswersParams.Controls;

  /**
   * Example of the answer you want back, not a JSON Schema. Values that can't be
   * found come back as `null`. Up to 8 levels deep, 500 values, and 16,000
   * characters. Defaults to `{ "result": "" }`.
   */
  json_format?: { [key: string]: unknown };

  /**
   * `fast` (10 credits) answers quickly, in up to 30 seconds. `ultra` (100 credits,
   * the default) reads more sources for deeper research, in up to 50 seconds.
   */
  mode?: 'fast' | 'ultra';

  /**
   * IDs of access policies to apply. A URL must pass all of them. Access policies
   * must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Labels for this request. Filter usage and logs by them in the dashboard or with
   * `GET /org/logs`.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebAnswersParams.TimeoutOpts;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebAnswersParams {
  /**
   * Choose which sites the research can use.
   */
  export interface Controls {
    /**
     * Never use these sites, sections, or pages. Same format as `sources`.
     */
    excludeSources?: Array<string>;

    /**
     * Only use these sites, sections, or pages. `example.com` covers the whole site
     * and its subdomains, `example.com/docs` one section, and
     * `example.com/docs/setup.html` one page.
     */
    sources?: Array<string>;
  }

  /**
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface WebExtractCompetitorsParams {
  /**
   * Company domain, such as `stripe.com`. Full URLs are reduced to their domain.
   */
  domain: string;

  /**
   * Exact number of direct competitors to return.
   */
  numCompetitors?: number;

  /**
   * Comma-separated labels, such as `production,team-alpha`. Filter usage and logs
   * by them.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebExtractCompetitorsParams.TimeoutOpts;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebExtractCompetitorsParams {
  /**
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface WebExtractStyleguideParams {
  /**
   * Emulate a light or dark color scheme. Each scheme is cached separately.
   */
  colorScheme?: 'light' | 'dark';

  /**
   * Exact page URL to analyze. Provide either `domain` or `directUrl`, not both.
   */
  directUrl?: string;

  /**
   * Domain to analyze, such as `stripe.com`. Provide either `domain` or `directUrl`,
   * not both.
   */
  domain?: string;

  /**
   * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
   * Defaults to 90 days, capped at 1 year.
   */
  maxAgeMs?: number | null;

  /**
   * Comma-separated IDs of access policies to apply. A URL must pass all of them.
   * Access policies must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Comma-separated labels, such as `production,team-alpha`. Filter usage and logs
   * by them.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebExtractStyleguideParams.TimeoutOpts;

  /**
   * `enabled` keeps this request out of logs and traces, and its content out of
   * usage logs. Brand data and hosted assets may still be stored. Needs ZDR on your
   * organization, or returns 403 `ZDR_NOT_ENABLED`.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebExtractStyleguideParams {
  /**
   * How long to wait, and what to return when time runs out.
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

export interface WebMapURLsParams {
  /**
   * Domain to map, such as `stripe.com`.
   */
  domain: string;

  /**
   * Your own HTTP proxy. The site is fetched only through it, uncached.
   */
  customProxy?: WebMapURLsParams.CustomProxy;

  /**
   * Leave out URLs matching this regex, even when they match `urlRegex`.
   */
  excludeUrlRegex?: string;

  /**
   * HTTP headers to send to the site. Credentials such as `Cookie` or
   * `Authorization` skip the cache.
   */
  headers?: { [key: string]: string };

  /**
   * Include URLs on subdomains.
   */
  includeSubdomains?: boolean;

  /**
   * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
   * Defaults to 2 days.
   */
  maxAgeMs?: number | null;

  /**
   * Maximum number of URLs to return.
   */
  maxLinks?: number;

  /**
   * Comma-separated IDs of access policies to apply. A URL must pass all of them.
   * Access policies must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Topic or phrase to look for. Returns matching URLs, most relevant first. Adds 1
   * credit.
   */
  search?: string;

  /**
   * Use this sitemap instead of discovering one. Must be on the domain or a
   * subdomain.
   */
  sitemapUrl?: string;

  /**
   * Comma-separated labels, such as `production,team-alpha`. Filter usage and logs
   * by them.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebMapURLsParams.TimeoutOpts;

  /**
   * Only return URLs matching this regex. Only matches count toward `maxLinks`.
   */
  urlRegex?: string;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebMapURLsParams {
  /**
   * Your own HTTP proxy. The site is fetched only through it, uncached.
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
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface WebScrapeParams {
  /**
   * Public HTTP or HTTPS URL to scrape.
   */
  url: string;

  /**
   * When keyless, return requested Markdown, HTML or custom parse results and report
   * a per-output error for screenshots, images, bytes, JSON, highlights or product
   * data. Requires at least one supported output. Other restrictions and
   * authenticated requests are unchanged.
   */
  allowPartialFormats?: boolean;

  /**
   * Options for the `changes` output. Use with `formats.changes: true`.
   */
  changesParams?: WebScrapeParams.ChangesParams;

  /**
   * Outputs to return. Turn on as many as you need in one request. Defaults to
   * Markdown (`{ "markdown": true }`).
   */
  formats?: WebScrapeParams.Formats;

  /**
   * Query for the `highlights` output. Required with `formats.highlights: true`.
   */
  highlightsParams?: WebScrapeParams.HighlightsParams;

  /**
   * Options for the `images` output. Use with `formats.images: true`.
   */
  imageParams?: WebScrapeParams.ImageParams;

  /**
   * Schema and instructions for the `json` output. Required with
   * `formats.json: true`.
   */
  jsonParams?: WebScrapeParams.JsonParams;

  /**
   * Options for the `markdown` output. Use with `formats.markdown: true`.
   */
  markdownParams?: WebScrapeParams.MarkdownParams;

  /**
   * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
   * Defaults to 3 days.
   */
  maxAgeMs?: number;

  /**
   * URL patterns for the `network` output. Required with `formats.network: true`.
   */
  networkParams?: WebScrapeParams.NetworkParams;

  /**
   * Your own CSS rules or a prebuilt parser, for the `parsed` output. Required with
   * `formats.parse: true`.
   */
  parseParams?: WebScrapeParams.CustomParser | WebScrapeParams.PrebuiltParser;

  /**
   * IDs of access policies to apply. A URL must pass all of them. Access policies
   * must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Options for the `product` output. Use with `formats.product: true`.
   */
  productParams?: WebScrapeParams.ProductParams;

  /**
   * Options for the `screenshot` output. Use with `formats.screenshot: true`.
   */
  screenshotParams?: WebScrapeParams.ScreenshotParams;

  /**
   * Browser and content settings for every output.
   */
  sharedParams?: WebScrapeParams.SharedParams;

  /**
   * Reuse equivalent successful public scrapes at no additional charge for up to 24
   * hours, subject to maxAgeMs. Requires authentication. Unavailable with ZDR,
   * credentials, custom proxies, actions, network capture or change detection.
   */
  swarm?: WebScrapeParams.Swarm;

  /**
   * Labels for this request. Filter usage and logs by them in the dashboard or with
   * `GET /org/logs`.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebScrapeParams.TimeoutOpts;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebScrapeParams {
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
   * Outputs to return. Turn on as many as you need in one request. Defaults to
   * Markdown (`{ "markdown": true }`).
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
    actions?: Array<SharedParams.Perform | SharedParams.Scroll | SharedParams.Wait | SharedParams.WaitFor>;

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
   * Reuse equivalent successful public scrapes at no additional charge for up to 24
   * hours, subject to maxAgeMs. Requires authentication. Unavailable with ZDR,
   * credentials, custom proxies, actions, network capture or change detection.
   */
  export interface Swarm {
    /**
     * Share this ID across agents in the same organization. Use a new ID for each
     * research run.
     */
    id: string;

    /**
     * For a repeat, return only the swarm acknowledgment instead of the page.
     */
    once?: boolean;
  }

  /**
   * How long to wait, and what to return when time runs out.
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

export interface WebScreenshotParams {
  /**
   * Dismiss cookie banners and close other popups and overlays before capture.
   */
  clearPopups?: boolean;

  /**
   * View the page in light or dark mode.
   */
  colorScheme?: 'light' | 'dark';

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
   * Exact URL to capture, such as `https://example.com/pricing`. Provide either
   * `domain` or `directUrl`, not both.
   */
  directUrl?: string;

  /**
   * Domain to capture, such as `stripe.com`. Provide either `domain` or `directUrl`,
   * not both.
   */
  domain?: string;

  /**
   * Capture the full scrollable page instead of only the viewport.
   */
  fullScreenshot?: 'true' | 'false';

  /**
   * Dismiss cookie consent banners before capture.
   */
  handleCookiePopup?: boolean;

  /**
   * HTTP headers to send to the target origin, such as
   * `headers[Authorization]=Bearer token`. Requests with headers skip the cache and
   * return the image as a data URL.
   */
  headers?: { [key: string]: string };

  /**
   * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
   * Defaults to 1 day.
   */
  maxAgeMs?: number | null;

  /**
   * Capture this type of page instead of the home page. Context.dev finds it among
   * the domain's links, in 30 languages. Only with `domain`.
   */
  page?: 'login' | 'signup' | 'blog' | 'careers' | 'pricing' | 'terms' | 'privacy' | 'contact';

  /**
   * Return the viewport-sized slice of the full page that starts this many pixels
   * from the top. Step by the viewport height, such as `0`, `1080`, `2160`, to walk
   * a long page. The last slice can be shorter. Overrides `fullScreenshot`.
   */
  scrollOffset?: number | null;

  /**
   * Comma-separated labels, such as `production,team-alpha`. Filter usage and logs
   * by them.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebScreenshotParams.TimeoutOpts;

  /**
   * Browser viewport size in pixels.
   */
  viewport?: WebScreenshotParams.Viewport;

  /**
   * Time to wait after the page loads before capturing, in milliseconds. `0` waits
   * 500 ms. `timeoutOpts.milliseconds` must be at least 10000 ms longer, or the
   * request fails with `TIMEOUT_TOO_SHORT_FOR_WAIT`.
   */
  waitForMs?: number | null;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebScreenshotParams {
  /**
   * How long to wait, and what to return when time runs out.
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

  /**
   * Browser viewport size in pixels.
   */
  export interface Viewport {
    /**
     * Viewport height in pixels.
     */
    height?: number;

    /**
     * Viewport width in pixels.
     */
    width?: number;
  }
}

export interface WebSearchParams {
  /**
   * Search query. Accepts natural language and search operators such as `site:`,
   * `-site:`, `inurl:`, `intitle:`, quoted phrases, and `OR`.
   */
  query: string;

  /**
   * Localize results to this country, as an ISO 3166-1 alpha-2 code such as `us` or
   * `de`.
   */
  country?:
    | 'af'
    | 'al'
    | 'dz'
    | 'as'
    | 'ad'
    | 'ao'
    | 'ai'
    | 'aq'
    | 'ag'
    | 'ar'
    | 'am'
    | 'aw'
    | 'au'
    | 'at'
    | 'az'
    | 'bs'
    | 'bh'
    | 'bd'
    | 'bb'
    | 'by'
    | 'be'
    | 'bz'
    | 'bj'
    | 'bm'
    | 'bt'
    | 'bo'
    | 'ba'
    | 'bw'
    | 'bv'
    | 'br'
    | 'io'
    | 'bn'
    | 'bg'
    | 'bf'
    | 'bi'
    | 'kh'
    | 'cm'
    | 'ca'
    | 'cv'
    | 'ky'
    | 'cf'
    | 'td'
    | 'cl'
    | 'cn'
    | 'cx'
    | 'cc'
    | 'co'
    | 'km'
    | 'cg'
    | 'cd'
    | 'ck'
    | 'cr'
    | 'ci'
    | 'hr'
    | 'cu'
    | 'cy'
    | 'cz'
    | 'dk'
    | 'dj'
    | 'dm'
    | 'do'
    | 'ec'
    | 'eg'
    | 'sv'
    | 'gq'
    | 'er'
    | 'ee'
    | 'et'
    | 'fk'
    | 'fo'
    | 'fj'
    | 'fi'
    | 'fr'
    | 'gf'
    | 'pf'
    | 'tf'
    | 'ga'
    | 'gm'
    | 'ge'
    | 'de'
    | 'gh'
    | 'gi'
    | 'gr'
    | 'gl'
    | 'gd'
    | 'gp'
    | 'gu'
    | 'gt'
    | 'gn'
    | 'gw'
    | 'gy'
    | 'ht'
    | 'hm'
    | 'va'
    | 'hn'
    | 'hk'
    | 'hu'
    | 'is'
    | 'in'
    | 'id'
    | 'ir'
    | 'iq'
    | 'ie'
    | 'il'
    | 'it'
    | 'jm'
    | 'jp'
    | 'jo'
    | 'kz'
    | 'ke'
    | 'ki'
    | 'kp'
    | 'kr'
    | 'kw'
    | 'kg'
    | 'la'
    | 'lv'
    | 'lb'
    | 'ls'
    | 'lr'
    | 'ly'
    | 'li'
    | 'lt'
    | 'lu'
    | 'mo'
    | 'mk'
    | 'mg'
    | 'mw'
    | 'my'
    | 'mv'
    | 'ml'
    | 'mt'
    | 'mh'
    | 'mq'
    | 'mr'
    | 'mu'
    | 'yt'
    | 'mx'
    | 'fm'
    | 'md'
    | 'mc'
    | 'mn'
    | 'ms'
    | 'ma'
    | 'mz'
    | 'mm'
    | 'na'
    | 'nr'
    | 'np'
    | 'nl'
    | 'an'
    | 'nc'
    | 'nz'
    | 'ni'
    | 'ne'
    | 'ng'
    | 'nu'
    | 'nf'
    | 'mp'
    | 'no'
    | 'om'
    | 'pk'
    | 'pw'
    | 'ps'
    | 'pa'
    | 'pg'
    | 'py'
    | 'pe'
    | 'ph'
    | 'pn'
    | 'pl'
    | 'pt'
    | 'pr'
    | 'qa'
    | 're'
    | 'ro'
    | 'ru'
    | 'rw'
    | 'sh'
    | 'kn'
    | 'lc'
    | 'pm'
    | 'vc'
    | 'ws'
    | 'sm'
    | 'st'
    | 'sa'
    | 'sn'
    | 'rs'
    | 'sc'
    | 'sl'
    | 'sg'
    | 'sk'
    | 'si'
    | 'sb'
    | 'so'
    | 'za'
    | 'gs'
    | 'es'
    | 'lk'
    | 'sd'
    | 'sr'
    | 'sj'
    | 'sz'
    | 'se'
    | 'ch'
    | 'sy'
    | 'tw'
    | 'tj'
    | 'tz'
    | 'th'
    | 'tl'
    | 'tg'
    | 'tk'
    | 'to'
    | 'tt'
    | 'tn'
    | 'tr'
    | 'tm'
    | 'tc'
    | 'tv'
    | 'ug'
    | 'ua'
    | 'ae'
    | 'gb'
    | 'us'
    | 'um'
    | 'uy'
    | 'uz'
    | 'vu'
    | 've'
    | 'vn'
    | 'vg'
    | 'vi'
    | 'wf'
    | 'eh'
    | 'ye'
    | 'zm'
    | 'zw';

  /**
   * Maximum length of each result's `description`, in characters.
   */
  descriptionMaxCharacters?: number | null;

  /**
   * Leave out results from these domains, such as `pinterest.com`.
   */
  excludeDomains?: Array<string>;

  /**
   * Restrict results to content published within this window.
   */
  freshness?: 'last_24_hours' | 'last_week' | 'last_month' | 'last_year';

  /**
   * Return the passages of each result that match the top-level `query`. Pages are
   * read with the `markdownOptions` settings.
   */
  highlightsOptions?: WebSearchParams.HighlightsOptions | null;

  /**
   * Only return results from these domains, such as `arxiv.org`.
   */
  includeDomains?: Array<string>;

  /**
   * Languages to return results in, as BCP 47 codes such as `en` or `de`, or `all`
   * for any language.
   */
  languages?:
    | 'all'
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
   * Scrape each result page to Markdown. Set `enabled` to `true` to turn it on.
   */
  markdownOptions?: WebSearchParams.MarkdownOptions | null;

  /**
   * Number of results to return.
   */
  numResults?: number;

  /**
   * IDs of access policies to apply. A URL must pass all of them. Access policies
   * must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Labels for this request. Filter usage and logs by them in the dashboard or with
   * `GET /org/logs`.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebSearchParams.TimeoutOpts;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebSearchParams {
  /**
   * Return the passages of each result that match the top-level `query`. Pages are
   * read with the `markdownOptions` settings.
   */
  export interface HighlightsOptions {
    /**
     * Return relevant passages for each result. Adds 1 credit per 10 results.
     */
    enabled?: boolean;

    /**
     * Maximum combined length of passages per result, in characters.
     */
    maxCharacters?: number;
  }

  /**
   * Scrape each result page to Markdown. Set `enabled` to `true` to turn it on.
   */
  export interface MarkdownOptions {
    /**
     * Scrape each result page to Markdown. Adds 1 credit per result that returns
     * Markdown.
     */
    enabled?: boolean;

    /**
     * Which iframe contents to include in the Markdown. `auto` includes the ones that
     * hold page content and skips ads and widgets. `true` includes every iframe;
     * `false` includes none.
     */
    includeFrames?: boolean | 'auto';

    /**
     * Include image references in the Markdown.
     */
    includeImages?: boolean;

    /**
     * Keep link URLs in the Markdown.
     */
    includeLinks?: boolean;

    /**
     * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
     * Defaults to 180 days with Markdown, or 365 days with highlights only.
     */
    maxAgeMs?: number | null;

    /**
     * Whether to parse PDFs and which pages to read.
     */
    pdf?: MarkdownOptions.Pdf;

    /**
     * Shorten inline base64 image data.
     */
    shortenBase64Images?: boolean;

    /**
     * How long to wait, and what to return when time runs out.
     */
    timeoutOpts?: MarkdownOptions.TimeoutOpts;

    /**
     * Keep only the main content, without navigation, headers, footers, or sidebars.
     */
    useMainContentOnly?: boolean;

    /**
     * Time to wait after each result page loads before reading it, in milliseconds.
     * `0` waits 500 ms. Helps with JavaScript-heavy pages.
     */
    waitForMs?: number | null;
  }

  export namespace MarkdownOptions {
    /**
     * Whether to parse PDFs and which pages to read.
     */
    export interface Pdf {
      /**
       * Last page to parse. Defaults to the end of the document.
       */
      end?: number;

      /**
       * Parse PDF results. When `false`, PDF results fail with `WEBSITE_ACCESS_ERROR`.
       */
      shouldParse?: boolean;

      /**
       * First page to parse, starting at 1.
       */
      start?: number;
    }

    /**
     * How long to wait, and what to return when time runs out.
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
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface WebWebCrawlMdParams {
  /**
   * Start URL, including `http://` or `https://`.
   */
  url: string;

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
   * Your own HTTP proxy. Every page is fetched only through it, uncached. Can't be
   * combined with `country`.
   */
  customProxy?: WebWebCrawlMdParams.CustomProxy;

  /**
   * Remove elements matching these CSS selectors. Overrides `includeSelectors`.
   */
  excludeSelectors?: Array<string> | null;

  /**
   * Skip URLs matching this regex, even when they match `urlRegex`. The start URL is
   * always scraped.
   */
  excludeUrlRegex?: string;

  /**
   * Follow links to subdomains, such as `docs.example.com` from `example.com`.
   */
  followSubdomains?: boolean;

  /**
   * Which iframes to include in each page's Markdown. `auto` includes the ones that
   * hold page content and skips ads and widgets. `true` includes every iframe;
   * `false` includes none.
   */
  includeFrames?: boolean | 'auto';

  /**
   * Include image references in the Markdown (`html-conversion` only).
   */
  includeImages?: boolean;

  /**
   * Keep link URLs in the Markdown (`html-conversion` only).
   */
  includeLinks?: boolean;

  /**
   * Keep only elements matching these CSS selectors.
   */
  includeSelectors?: Array<string> | null;

  /**
   * Maximum age of a cached result, in milliseconds. `0` always fetches fresh.
   * Defaults to 1 day.
   */
  maxAgeMs?: number | null;

  /**
   * Maximum link depth from the start URL. `0` crawls only the start URL. Omit for
   * no depth limit.
   */
  maxDepth?: number;

  /**
   * Maximum number of pages to crawl.
   */
  maxPages?: number;

  /**
   * Whether to parse PDFs and which pages to read.
   */
  pdf?: WebWebCrawlMdParams.Pdf;

  /**
   * IDs of access policies to apply. A URL must pass all of them. Access policies
   * must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Let CSS animations and transitions settle before reading each page.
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
   * Time budget for the crawl, in milliseconds. When it runs out, you get the pages
   * collected so far.
   */
  stopAfterMs?: number;

  /**
   * Labels for this request. Filter usage and logs by them in the dashboard or with
   * `GET /org/logs`.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: WebWebCrawlMdParams.TimeoutOpts;

  /**
   * Only crawl URLs matching this regex.
   */
  urlRegex?: string;

  /**
   * Keep only the main content, without navigation, headers, footers, or sidebars.
   */
  useMainContentOnly?: boolean;

  /**
   * Time to wait after each page loads, in milliseconds. `timeoutOpts.milliseconds`
   * must be at least 10000 ms longer, or the request fails with
   * `TIMEOUT_TOO_SHORT_FOR_WAIT`.
   */
  waitForMs?: number | null;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace WebWebCrawlMdParams {
  /**
   * Your own HTTP proxy. Every page is fetched only through it, uncached. Can't be
   * combined with `country`.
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
     * Parse PDFs. When `false`, PDFs are left out of the results and don't count as
     * failures.
     */
    shouldParse?: boolean;

    /**
     * First page to parse, starting at 1.
     */
    start?: number;
  }

  /**
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export declare namespace Web {
  export {
    type WebAnswersResponse as WebAnswersResponse,
    type WebExtractCompetitorsResponse as WebExtractCompetitorsResponse,
    type WebExtractStyleguideResponse as WebExtractStyleguideResponse,
    type WebMapURLsResponse as WebMapURLsResponse,
    type WebScrapeResponse as WebScrapeResponse,
    type WebScreenshotResponse as WebScreenshotResponse,
    type WebSearchResponse as WebSearchResponse,
    type WebWebCrawlMdResponse as WebWebCrawlMdResponse,
    type WebAnswersParams as WebAnswersParams,
    type WebExtractCompetitorsParams as WebExtractCompetitorsParams,
    type WebExtractStyleguideParams as WebExtractStyleguideParams,
    type WebMapURLsParams as WebMapURLsParams,
    type WebScrapeParams as WebScrapeParams,
    type WebScreenshotParams as WebScreenshotParams,
    type WebSearchParams as WebSearchParams,
    type WebWebCrawlMdParams as WebWebCrawlMdParams,
  };
}
