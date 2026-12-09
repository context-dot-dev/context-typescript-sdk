// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import {
  Batch,
  BatchCancelResponse,
  BatchDeleteResponse,
  BatchGetResultsParams,
  BatchGetResultsResponse,
  BatchListParams,
  BatchListResponse,
  BatchRetrieveResponse,
  BatchSubmitParams,
  BatchSubmitResponse,
  CrawlControls,
  Failure,
  Intake,
  PageErrorCount,
} from './resources/batch';
import {
  Brand,
  BrandRetrieveParams,
  BrandRetrieveResponse,
  BrandSearchParams,
  BrandSearchResponse,
} from './resources/brand';
import { Feedback, FeedbackSubmitParams, FeedbackSubmitResponse } from './resources/feedback';
import {
  Industry,
  IndustryRetrieveNaicsParams,
  IndustryRetrieveNaicsResponse,
  IndustryRetrieveSicParams,
  IndustryRetrieveSicResponse,
} from './resources/industry';
import { LogListParams, LogListResponse, LogRetrieveResponse, Logs } from './resources/logs';
import {
  MonitorCreateParams,
  MonitorCreateResponse,
  MonitorDeleteResponse,
  MonitorGetCreditUsageParams,
  MonitorGetCreditUsageResponse,
  MonitorGetLimitsResponse,
  MonitorListAccountChangesParams,
  MonitorListAccountChangesResponse,
  MonitorListAccountRunsParams,
  MonitorListAccountRunsResponse,
  MonitorListChangesParams,
  MonitorListChangesResponse,
  MonitorListParams,
  MonitorListResponse,
  MonitorListRunsParams,
  MonitorListRunsResponse,
  MonitorRetrieveChangeResponse,
  MonitorRetrieveResponse,
  MonitorRetrieveRunParams,
  MonitorRetrieveRunResponse,
  MonitorRotateWebhookSecretResponse,
  MonitorRunResponse,
  MonitorUpdateParams,
  MonitorUpdateResponse,
  Monitors,
  WebhookDelivery,
} from './resources/monitors';
import { News, NewsSearchParams, NewsSearchResponse } from './resources/news';
import { Parse, ParseHandleParams, ParseHandleResponse } from './resources/parse';
import {
  People,
  PersonEnrichParams,
  PersonEnrichResponse,
  PersonSearchParams,
  PersonSearchResponse,
} from './resources/people';
import { Scholar, ScholarSearchParams, ScholarSearchResponse } from './resources/scholar';
import { Utility, UtilityPrefetchParams, UtilityPrefetchResponse } from './resources/utility';
import {
  Web,
  WebAnswersParams,
  WebAnswersResponse,
  WebExtractCompetitorsParams,
  WebExtractCompetitorsResponse,
  WebExtractStyleguideParams,
  WebExtractStyleguideResponse,
  WebMapURLsParams,
  WebMapURLsResponse,
  WebScrapeParams,
  WebScrapeResponse,
  WebScreenshotParams,
  WebScreenshotResponse,
  WebSearchParams,
  WebSearchResponse,
  WebWebCrawlMdParams,
  WebWebCrawlMdResponse,
} from './resources/web';
import { Browser } from './resources/browser/browser';
import { RetryConfig, Webhooks } from './resources/webhooks/webhooks';
import { type Fetch } from './internal/builtin-types';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

export interface ClientOptions {
  /**
   * Defaults to process.env['CONTEXT_DEV_API_KEY'].
   */
  apiKey?: string | null | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['CONTEXT_DEV_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['CONTEXT_DEV_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Context Dev API.
 */
export class ContextDev {
  apiKey: string | null;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Context Dev API.
   *
   * @param {string | null | undefined} [opts.apiKey=process.env['CONTEXT_DEV_API_KEY'] ?? null]
   * @param {string} [opts.baseURL=process.env['CONTEXT_DEV_BASE_URL'] ?? https://api.context.dev/v1] - Override the default base URL for the API.
   * @param {number} [opts.timeout=2 minutes] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({ baseURL = readEnv('CONTEXT_DEV_BASE_URL'), apiKey: rawApiKey, ...opts }: ClientOptions = {}) {
    const explicitKeyless = rawApiKey === null || (typeof rawApiKey === 'string' && rawApiKey.trim() === '');
    const resolvedApiKey = rawApiKey === undefined ? readEnv('CONTEXT_DEV_API_KEY') ?? null : rawApiKey;
    const apiKey = typeof resolvedApiKey === 'string' && resolvedApiKey.trim() === '' ? null : resolvedApiKey;

    const options: ClientOptions = {
      apiKey,
      ...opts,
      baseURL: baseURL || `https://api.context.dev/v1`,
    };

    this.baseURL = options.baseURL!;
    this.timeout = options.timeout ?? ContextDev.DEFAULT_TIMEOUT /* 2 minutes */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('CONTEXT_DEV_LOG'), "process.env['CONTEXT_DEV_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('CONTEXT_DEV_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          const key = line.substring(0, colon).trim();
          if (explicitKeyless && key.toLowerCase() === 'authorization') {
            continue;
          }
          parsed[key] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = buildHeaders([parsed, options.defaultHeaders]);
    }

    this._options = options;

    this.apiKey = apiKey;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const explicitKeyless =
      options.apiKey === null || (typeof options.apiKey === 'string' && options.apiKey.trim() === '');
    const nextApiKey = options.apiKey === undefined ? this.apiKey : options.apiKey;
    const hasDefaultHeadersOverride = Object.prototype.hasOwnProperty.call(options, 'defaultHeaders');

    let defaultHeaders = options.defaultHeaders;
    if (!hasDefaultHeadersOverride) {
      defaultHeaders = this._options.defaultHeaders;
      if (explicitKeyless && defaultHeaders) {
        const stripped = buildHeaders([defaultHeaders]);
        stripped.values.delete('authorization');
        defaultHeaders = stripped;
      }
    }

    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      baseURL: this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      ...options,
      apiKey: nextApiKey,
      defaultHeaders,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== 'https://api.context.dev/v1';
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    if (this.apiKey == null || this.apiKey.trim() === '') {
      return undefined;
    }
    return buildHeaders([{ Authorization: `Bearer ${this.apiKey}` }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const retryAfterMillis = this.parseRetryAfterMillis(response.headers);
      let prefetchedErrText: string | undefined;
      let prefetchedErrJSON: any;
      let hasPrefetchedBody = false;

      if (retriesRemaining && this.needsRateLimitBodyForRetry(response, retryAfterMillis)) {
        const remainingBudgetMs = Math.max(0, timeout - (Date.now() - startTime));
        try {
          prefetchedErrText = await this.readResponseTextWithTimeout(
            response,
            remainingBudgetMs,
            options.signal,
          );
          prefetchedErrJSON = safeJSON(prefetchedErrText) as any;
          hasPrefetchedBody = true;
        } catch (readErr) {
          await Shims.CancelReadableStream(response.body).catch(() => {});
          if (readErr instanceof Errors.APIUserAbortError || options.signal?.aborted) {
            throw new Errors.APIUserAbortError();
          }
          const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
          loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
          loggerFor(this).debug(
            `[${requestLogID}] response body read error (${retryMessage})`,
            formatRequestDetails({
              retryOfRequestLogID,
              url: response.url,
              status: response.status,
              headers: response.headers,
              message: castToError(readErr).message,
              durationMs: Date.now() - startTime,
            }),
          );
          return this.retryRequest(
            options,
            retriesRemaining,
            retryOfRequestLogID ?? requestLogID,
            response.headers,
            response.status,
            retryAfterMillis,
          );
        }
      }

      const shouldRetry = await this.shouldRetry(response, prefetchedErrJSON, retryAfterMillis);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        if (!hasPrefetchedBody) {
          await Shims.CancelReadableStream(response.body).catch(() => {});
        }
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
          response.status,
          retryAfterMillis,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      let errText: string;
      if (hasPrefetchedBody) {
        errText = prefetchedErrText ?? '';
      } else if (response.status === 429) {
        const remainingBudgetMs = Math.max(0, timeout - (Date.now() - startTime));
        try {
          errText = await this.readResponseTextWithTimeout(response, remainingBudgetMs, options.signal);
        } catch (readErr) {
          await Shims.CancelReadableStream(response.body).catch(() => {});
          if (readErr instanceof Errors.APIUserAbortError || options.signal?.aborted) {
            throw new Errors.APIUserAbortError();
          }
          errText = castToError(readErr).message;
        }
      } else {
        errText = await response.text().catch((err: any) => castToError(err).message);
      }
      const errJSON = hasPrefetchedBody ? prefetchedErrJSON : (safeJSON(errText) as any);
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async readResponseTextWithTimeout(
    response: Response,
    timeoutMs: number,
    signal?: AbortSignal | null,
  ): Promise<string> {
    if (signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let onAbort: (() => void) | undefined;

    try {
      const textPromise = response.text();
      // Prevent unhandled rejection if timeout/abort settles first.
      textPromise.catch(() => {});

      const racePromises: Promise<string>[] = [
        textPromise,
        new Promise<string>((_, reject) => {
          timer = setTimeout(() => {
            reject(new Errors.APIConnectionTimeoutError());
          }, timeoutMs);
        }),
      ];

      if (signal) {
        racePromises.push(
          new Promise<string>((_, reject) => {
            onAbort = () => reject(new Errors.APIUserAbortError());
            signal.addEventListener('abort', onAbort, { once: true });
          }),
        );
      }

      return await Promise.race(racePromises);
    } finally {
      if (timer !== undefined) clearTimeout(timer);
      if (signal && onAbort) signal.removeEventListener('abort', onAbort);
    }
  }

  private async sleepWithSignal(ms: number, signal?: AbortSignal | null): Promise<void> {
    if (signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }
    if (ms <= 0) {
      await sleep(0);
      if (signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      return;
    }
    if (!signal) {
      await sleep(ms);
      return;
    }

    await new Promise<void>((resolve, reject) => {
      const onAbort = () => {
        clearTimeout(timer);
        reject(new Errors.APIUserAbortError());
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  private parseStrictFiniteNumber(value: string): number | undefined {
    const trimmed = value.trim();
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
      return undefined;
    }
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  private parseRetryAfterMillis(responseHeaders?: Headers | undefined): number | undefined {
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = this.parseStrictFiniteNumber(retryAfterMillisHeader);
      if (timeoutMs !== undefined) {
        return timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader) {
      const timeoutSeconds = this.parseStrictFiniteNumber(retryAfterHeader);
      if (timeoutSeconds !== undefined) {
        return timeoutSeconds * 1000;
      }
      const trimmed = retryAfterHeader.trim();
      // Only parse RFC 7231 / RFC 850 / asctime HTTP-date values (reject arbitrary text like "90 seconds").
      if (
        /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i.test(
          trimmed,
        )
      ) {
        const parsedDate = Date.parse(trimmed);
        if (Number.isFinite(parsedDate)) {
          return parsedDate - Date.now();
        }
      }
    }

    return undefined;
  }

  private needsRateLimitBodyForRetry(response: Response, retryAfterMillis?: number): boolean {
    if (response.status !== 429) return false;
    const shouldRetryHeader = response.headers.get('x-should-retry');
    if (shouldRetryHeader === 'true' || shouldRetryHeader === 'false') return false;
    if (retryAfterMillis !== undefined && retryAfterMillis > 60_000) return false;
    return true;
  }

  private isNonRetryableRateLimitBody(errJSON: unknown): boolean {
    if (typeof errJSON !== 'object' || errJSON === null) return false;
    const record = errJSON as Record<string, unknown>;
    const topCode = record['error_code'];
    if (topCode === 'KEYLESS_LIMIT_REACHED') return true;
    const nested = record['error'];
    if (typeof nested === 'object' && nested !== null) {
      return (nested as Record<string, unknown>)['error_code'] === 'KEYLESS_LIMIT_REACHED';
    }
    return false;
  }

  private async shouldRetry(
    response: Response,
    errJSON?: unknown,
    retryAfterMillis?: number,
  ): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits unless the response signals a non-retryable keyless limit or a wait > 60s.
    if (response.status === 429) {
      const effectiveRetryAfter = retryAfterMillis ?? this.parseRetryAfterMillis(response.headers);
      if (effectiveRetryAfter !== undefined && effectiveRetryAfter > 60_000) return false;
      if (this.isNonRetryableRateLimitBody(errJSON)) return false;
      return true;
    }

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
    responseStatus?: number,
    precomputedRetryAfterMillis?: number,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    const parsedRetryAfter =
      precomputedRetryAfterMillis !== undefined ? precomputedRetryAfterMillis : (
        this.parseRetryAfterMillis(responseHeaders)
      );
    if (parsedRetryAfter !== undefined) {
      if (responseStatus === 429) {
        if (parsedRetryAfter >= 0 && parsedRetryAfter <= 60_000) {
          timeoutMillis = parsedRetryAfter;
        }
      } else {
        timeoutMillis = parsedRetryAfter;
      }
    }

    // If the API asks us to wait a reasonable amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await this.sleepWithSignal(timeoutMillis, options.signal);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static ContextDev = this;
  static DEFAULT_TIMEOUT = 120000; // 2 minutes

  static ContextDevError = Errors.ContextDevError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  /**
   * Convert uploaded files, such as PDFs and Office documents, into Markdown.
   */
  parse: API.Parse = new API.Parse(this);
  web: API.Web = new API.Web(this);
  /**
   * Retrieve a brand's logos, colors, company details, and social links, or find brands by name or domain.
   */
  brand: API.Brand = new API.Brand(this);
  /**
   * Extract structured data, competitors, styleguides, and fonts from any website.
   */
  industry: API.Industry = new API.Industry(this);
  /**
   * Prefetch brand and styleguide data so later lookups return sooner.
   */
  utility: API.Utility = new API.Utility(this);
  /**
   * Watch websites on a schedule for exact or meaningful changes.
   */
  monitors: API.Monitors = new API.Monitors(this);
  /**
   * Scrape up to 100,000 URLs or crawl a site asynchronously.
   */
  batch: API.Batch = new API.Batch(this);
  webhooks: API.Webhooks = new API.Webhooks(this);
  /**
   * Enrich a person from identity clues, or find people with a natural-language query.
   */
  people: API.People = new API.People(this);
  /**
   * Search live and historical news by company or with a natural-language query.
   */
  news: API.News = new API.News(this);
  /**
   * Search full-text academic papers from arXiv and Europe PMC.
   */
  scholar: API.Scholar = new API.Scholar(this);
  /**
   * Inspect your organization's API requests, including retained inputs and responses.
   */
  logs: API.Logs = new API.Logs(this);
  browser: API.Browser = new API.Browser(this);
  /**
   * Report bugs, wrong results, and docs mismatches to the Context.dev team.
   */
  feedback: API.Feedback = new API.Feedback(this);
}

ContextDev.Parse = Parse;
ContextDev.Web = Web;
ContextDev.Brand = Brand;
ContextDev.Industry = Industry;
ContextDev.Utility = Utility;
ContextDev.Monitors = Monitors;
ContextDev.Batch = Batch;
ContextDev.Webhooks = Webhooks;
ContextDev.People = People;
ContextDev.News = News;
ContextDev.Scholar = Scholar;
ContextDev.Logs = Logs;
ContextDev.Browser = Browser;
ContextDev.Feedback = Feedback;

export declare namespace ContextDev {
  export type RequestOptions = Opts.RequestOptions;

  export {
    Parse as Parse,
    type ParseHandleResponse as ParseHandleResponse,
    type ParseHandleParams as ParseHandleParams,
  };

  export {
    Web as Web,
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

  export {
    Brand as Brand,
    type BrandRetrieveResponse as BrandRetrieveResponse,
    type BrandSearchResponse as BrandSearchResponse,
    type BrandRetrieveParams as BrandRetrieveParams,
    type BrandSearchParams as BrandSearchParams,
  };

  export {
    Industry as Industry,
    type IndustryRetrieveNaicsResponse as IndustryRetrieveNaicsResponse,
    type IndustryRetrieveSicResponse as IndustryRetrieveSicResponse,
    type IndustryRetrieveNaicsParams as IndustryRetrieveNaicsParams,
    type IndustryRetrieveSicParams as IndustryRetrieveSicParams,
  };

  export {
    Utility as Utility,
    type UtilityPrefetchResponse as UtilityPrefetchResponse,
    type UtilityPrefetchParams as UtilityPrefetchParams,
  };

  export {
    Monitors as Monitors,
    type WebhookDelivery as WebhookDelivery,
    type MonitorCreateResponse as MonitorCreateResponse,
    type MonitorRetrieveResponse as MonitorRetrieveResponse,
    type MonitorUpdateResponse as MonitorUpdateResponse,
    type MonitorListResponse as MonitorListResponse,
    type MonitorDeleteResponse as MonitorDeleteResponse,
    type MonitorGetCreditUsageResponse as MonitorGetCreditUsageResponse,
    type MonitorGetLimitsResponse as MonitorGetLimitsResponse,
    type MonitorListAccountChangesResponse as MonitorListAccountChangesResponse,
    type MonitorListAccountRunsResponse as MonitorListAccountRunsResponse,
    type MonitorListChangesResponse as MonitorListChangesResponse,
    type MonitorListRunsResponse as MonitorListRunsResponse,
    type MonitorRetrieveChangeResponse as MonitorRetrieveChangeResponse,
    type MonitorRetrieveRunResponse as MonitorRetrieveRunResponse,
    type MonitorRotateWebhookSecretResponse as MonitorRotateWebhookSecretResponse,
    type MonitorRunResponse as MonitorRunResponse,
    type MonitorCreateParams as MonitorCreateParams,
    type MonitorUpdateParams as MonitorUpdateParams,
    type MonitorListParams as MonitorListParams,
    type MonitorGetCreditUsageParams as MonitorGetCreditUsageParams,
    type MonitorListAccountChangesParams as MonitorListAccountChangesParams,
    type MonitorListAccountRunsParams as MonitorListAccountRunsParams,
    type MonitorListChangesParams as MonitorListChangesParams,
    type MonitorListRunsParams as MonitorListRunsParams,
    type MonitorRetrieveRunParams as MonitorRetrieveRunParams,
  };

  export {
    Batch as Batch,
    type PageErrorCount as PageErrorCount,
    type Failure as Failure,
    type CrawlControls as CrawlControls,
    type Intake as Intake,
    type BatchRetrieveResponse as BatchRetrieveResponse,
    type BatchListResponse as BatchListResponse,
    type BatchDeleteResponse as BatchDeleteResponse,
    type BatchCancelResponse as BatchCancelResponse,
    type BatchGetResultsResponse as BatchGetResultsResponse,
    type BatchSubmitResponse as BatchSubmitResponse,
    type BatchListParams as BatchListParams,
    type BatchGetResultsParams as BatchGetResultsParams,
    type BatchSubmitParams as BatchSubmitParams,
  };

  export { Webhooks as Webhooks, type RetryConfig as RetryConfig };

  export {
    People as People,
    type PersonEnrichResponse as PersonEnrichResponse,
    type PersonSearchResponse as PersonSearchResponse,
    type PersonEnrichParams as PersonEnrichParams,
    type PersonSearchParams as PersonSearchParams,
  };

  export {
    News as News,
    type NewsSearchResponse as NewsSearchResponse,
    type NewsSearchParams as NewsSearchParams,
  };

  export {
    Scholar as Scholar,
    type ScholarSearchResponse as ScholarSearchResponse,
    type ScholarSearchParams as ScholarSearchParams,
  };

  export {
    Logs as Logs,
    type LogRetrieveResponse as LogRetrieveResponse,
    type LogListResponse as LogListResponse,
    type LogListParams as LogListParams,
  };

  export { Browser as Browser };

  export {
    Feedback as Feedback,
    type FeedbackSubmitResponse as FeedbackSubmitResponse,
    type FeedbackSubmitParams as FeedbackSubmitParams,
  };
}
