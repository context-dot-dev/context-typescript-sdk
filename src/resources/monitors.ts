// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';
import type * as WebhooksAPI from './webhooks/webhooks';

export class Monitors extends APIResource {
  /**
   * Watch a web page, a sitemap, data extracted from a site, or web search results on a schedule, and get a webhook when something changes. Creating a monitor queues its baseline run right away.
   *
   * @param {MonitorCreateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorCreateResponse>} Monitor created.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.create({
   *   mode: 'web',
   *   name: 'Acme pricing page',
   *   target: { type: 'page', url: 'https://acme.com/pricing' },
   *   change_detection: { type: 'exact' },
   *   schedule: { type: 'interval', frequency: 6, unit: 'hours' },
   *   webhook: { url: 'https://example.com/webhook' },
   * });
   * ```
   */
  create(body: MonitorCreateParams, options?: RequestOptions): APIPromise<MonitorCreateResponse> {
    return this._client.post('/monitors', { body, ...options });
  }

  /**
   * Retrieve a monitor's configuration, status, and current baseline.
   *
   * @param {string} monitorID - ID of the monitor.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorRetrieveResponse>} The monitor.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.retrieve('mon_123');
   * ```
   */
  retrieve(monitorID: string, options?: RequestOptions): APIPromise<MonitorRetrieveResponse> {
    return this._client.get(__scalarPath`/monitors/${monitorID}`, options);
  }

  /**
   * Change a monitor's settings, or pause and resume it. Changing the target or change detection replaces the baseline and queues a new baseline run.
   *
   * @param {string} monitorID - ID of the monitor.
   * @param {MonitorUpdateParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorUpdateResponse>} Monitor updated.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.update('mon_123', {
   *   name: 'Acme pricing monitor',
   *   status: 'active',
   *   schedule: { type: 'interval', frequency: 1, unit: 'hours' },
   *   webhook: { url: 'https://example.com/webhook' },
   * });
   * ```
   */
  update(
    monitorID: string,
    body: MonitorUpdateParams,
    options?: RequestOptions,
  ): APIPromise<MonitorUpdateResponse> {
    return this._client.patch(__scalarPath`/monitors/${monitorID}`, { body, ...options });
  }

  /**
   * List your monitors, newest first. Search by name, URL, or instructions, and filter by status, target type, detection type, or tags.
   *
   * @param {MonitorListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorListResponse>} A page of monitors.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.list();
   * ```
   */
  list(
    query: MonitorListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MonitorListResponse> {
    return this._client.get('/monitors', { query, ...options });
  }

  /**
   * Delete a monitor along with its runs, changes, and baseline. Future runs and pending webhook retries stop.
   *
   * @param {string} monitorID - ID of the monitor.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorDeleteResponse>} Monitor deleted.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.delete('mon_123');
   * ```
   */
  delete(monitorID: string, options?: RequestOptions): APIPromise<MonitorDeleteResponse> {
    return this._client.delete(__scalarPath`/monitors/${monitorID}`, options);
  }

  /**
   * List credits charged per monitor, highest first, from up to the 10,000 most recent runs in the time window. Pass `tag` to report on one group of monitors, such as a single customer's.
   *
   * @param {MonitorGetCreditUsageParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorGetCreditUsageResponse>} Credit usage per monitor.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.getCreditUsage();
   * ```
   */
  getCreditUsage(
    query: MonitorGetCreditUsageParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MonitorGetCreditUsageResponse> {
    return this._client.get('/monitors/credit-usage', { query, ...options });
  }

  /**
   * Retrieve how many monitors your organization has and how many your plan allows.
   *
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorGetLimitsResponse>} Monitor count and limit.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.getLimits();
   * ```
   */
  getLimits(options?: RequestOptions): APIPromise<MonitorGetLimitsResponse> {
    return this._client.get('/monitors/limits', options);
  }

  /**
   * List detected changes across all your monitors, newest first. Filter by monitor, target type, detection type, tag, or time range.
   *
   * @param {MonitorListAccountChangesParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorListAccountChangesResponse>} A page of changes.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.listAccountChanges();
   * ```
   */
  listAccountChanges(
    query: MonitorListAccountChangesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MonitorListAccountChangesResponse> {
    return this._client.get('/monitors/changes', { query, ...options });
  }

  /**
   * List runs across all your monitors, newest first.
   *
   * @param {MonitorListAccountRunsParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorListAccountRunsResponse>} A page of runs.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.listAccountRuns();
   * ```
   */
  listAccountRuns(
    query: MonitorListAccountRunsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MonitorListAccountRunsResponse> {
    return this._client.get('/monitors/runs', { query, ...options });
  }

  /**
   * List a monitor's detected changes, newest first. Each change includes its full diff and evidence.
   *
   * @param {string} monitorID - ID of the monitor.
   * @param {MonitorListChangesParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorListChangesResponse>} A page of changes.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.listChanges('mon_123');
   * ```
   */
  listChanges(
    monitorID: string,
    query: MonitorListChangesParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MonitorListChangesResponse> {
    return this._client.get(__scalarPath`/monitors/${monitorID}/changes`, { query, ...options });
  }

  /**
   * List a monitor's runs, newest first.
   *
   * @param {string} monitorID - ID of the monitor.
   * @param {MonitorListRunsParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorListRunsResponse>} A page of runs.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.listRuns('mon_123');
   * ```
   */
  listRuns(
    monitorID: string,
    query: MonitorListRunsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MonitorListRunsResponse> {
    return this._client.get(__scalarPath`/monitors/${monitorID}/runs`, { query, ...options });
  }

  /**
   * Retrieve a detected change with its summary, diff, URLs, and evidence.
   *
   * @param {string} changeID - ID of the change.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorRetrieveChangeResponse>} The change.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.retrieveChange('chg_123');
   * ```
   */
  retrieveChange(changeID: string, options?: RequestOptions): APIPromise<MonitorRetrieveChangeResponse> {
    return this._client.get(__scalarPath`/monitors/changes/${changeID}`, options);
  }

  /**
   * Retrieve a run's status, timing, credit charge, and webhook deliveries. If the run found a change, `change_id` points to it.
   *
   * @param {string} runID - ID of the run.
   * @param {MonitorRetrieveRunParams} params - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorRetrieveRunResponse>} The run.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.retrieveRun('run_123', {
   *   monitor_id: 'mon_123',
   * });
   * ```
   */
  retrieveRun(
    runID: string,
    params: MonitorRetrieveRunParams,
    options?: RequestOptions,
  ): APIPromise<MonitorRetrieveRunResponse> {
    const { monitor_id } = params;
    return this._client.get(__scalarPath`/monitors/${monitor_id}/runs/${runID}`, options);
  }

  /**
   * Replace the monitor's webhook signing secret. The new secret signs every delivery attempt from now on, including retries.
   *
   * @param {string} monitorID - ID of the monitor.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorRotateWebhookSecretResponse>} Secret rotated. Returns the monitor with the new `webhook.secret`.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.rotateWebhookSecret('mon_123');
   * ```
   */
  rotateWebhookSecret(
    monitorID: string,
    options?: RequestOptions,
  ): APIPromise<MonitorRotateWebhookSecretResponse> {
    return this._client.post(__scalarPath`/monitors/${monitorID}/webhook/rotate-secret`, options);
  }

  /**
   * Queue a run now without changing the monitor's schedule. Returns the run ID to poll. Paused monitors return `409`.
   *
   * @param {string} monitorID - ID of the monitor.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<MonitorRunResponse>} Run queued.
   *
   * @example
   * ```ts
   * const monitor = await client.monitors.run('mon_123');
   * ```
   */
  run(monitorID: string, options?: RequestOptions): APIPromise<MonitorRunResponse> {
    return this._client.post(__scalarPath`/monitors/${monitorID}/run`, options);
  }
}

export interface WebhookDelivery {
  /**
   * Event ID, sent in the `X-Context-Id` header.
   */
  event_id: string;
  /**
   * Event this delivery carried.
   */
  event: 'change.detected' | 'run.completed';
  /**
   * Outcome of the delivery: `delivered` (2xx response), `rejected` (non-2xx response), `failed` (no response), or `skipped_unsafe_url` (the URL isn't a safe public endpoint).
   */
  status: 'delivered' | 'rejected' | 'failed' | 'skipped_unsafe_url';
  /**
   * Final HTTP status from your endpoint. `null` when no response was received.
   * @minimum 100
   * @maximum 599
   */
  http_status: number | null;
  /**
   * When the delivery was attempted.
   * @format date-time
   */
  attempted_at: string;
  error: WebhookDelivery.Error | null;
  /**
   * ID for looking up or retrying this delivery, when available.
   */
  delivery_id?: string;
}

export namespace WebhookDelivery {
  export interface Error {
    /**
     * Machine-readable error code, such as `fetch_failed`.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }
}

export interface MonitorCreateParams {
  /**
   * Display name for the monitor.
   * @minLength 1
   * @maxLength 200
   */
  name: string;
  /**
   * What to watch: a page, a sitemap, data extracted from a site, or web search results.
   */
  target:
    | MonitorCreateParams.MonitorsPageTarget
    | MonitorCreateParams.MonitorsSitemapTarget
    | MonitorCreateParams.MonitorsExtractTarget
    | MonitorCreateParams.MonitorsSearchTarget;
  /**
   * Monitor category. Always `web`.
   */
  mode?: 'web';
  /**
   * How changes are judged. Defaults to `semantic` for extract and search targets and for page targets with `instructions`; otherwise `exact`. Sitemap targets support only `exact`, and extract targets only `semantic`.
   */
  change_detection?:
    | MonitorCreateParams.MonitorsExactChangeDetection
    | MonitorCreateParams.MonitorsSemanticChangeDetection;
  /**
   * How often the monitor runs. Defaults to once a day.
   */
  schedule?: MonitorCreateParams.Schedule;
  /**
   * Webhook that receives monitor events. `null` when no webhook is configured.
   */
  webhook?: MonitorCreateParams.Webhook | null;
  /**
   * Labels for grouping monitors. Filter monitors, changes, and credit usage by tag.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Access policy IDs to apply to every run. Requires access policies enabled for your organization; otherwise returns `ACCESS_POLICIES_NOT_ENABLED`.
   */
  policies?: Array<string>;
}

export namespace MonitorCreateParams {
  export interface MonitorsPageTarget {
    /**
     * Use `page` to watch one web page.
     */
    type: 'page';
    /**
     * Public HTTP(S) URL of the page to watch.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the changes that matter. Requires `semantic` detection, which is selected when `change_detection` is omitted.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
    /**
     * Collapse whitespace before comparing text, so spacing-only edits are not reported.
     * @default true
     */
    normalize_whitespace?: boolean;
    /**
     * CSS selectors for the regions to watch. Omit or leave empty to watch the main content. Changing it resets the baseline.
     * @maxItems 50
     */
    include_selectors?: Array<string>;
    /**
     * CSS selectors for regions to ignore, applied after `include_selectors`. Changing it resets the baseline.
     * @maxItems 50
     */
    exclude_selectors?: Array<string>;
    /**
     * Browser actions to run in order after the page loads and before each capture. Requires a paid plan. Changing it resets the baseline.
     * @maxItems 5
     */
    actions?: Array<
      | MonitorsPageTarget.WebScrapeWaitAction
      | MonitorsPageTarget.WebScrapePerformAction
      | MonitorsPageTarget.WebScrapeScrollAction
    > | null;
  }

  export namespace MonitorsPageTarget {
    export interface WebScrapeWaitAction {
      /**
       * Use `wait` to pause for a fixed duration.
       */
      do: 'wait';
      /**
       * Time to pause in milliseconds before the next action.
       * @minimum 0
       * @maximum 30000
       */
      timeMs: number;
    }

    export interface WebScrapePerformAction {
      /**
       * Use `perform` for a plain-language browser instruction.
       */
      do: 'perform';
      /**
       * One browser instruction, such as clicking a button or entering text.
       * @minLength 1
       * @maxLength 500
       */
      action: string;
    }

    export interface WebScrapeScrollAction {
      /**
       * Use `scroll` to move through the page or a container.
       */
      do: 'scroll';
      /**
       * Direction to scroll.
       */
      direction?: 'up' | 'down' | 'left' | 'right';
      /**
       * Distance per scroll: pixels, one `viewport`, or `max` to reach the end.
       */
      amount?: number | 'viewport' | 'max';
      /**
       * Scroll the first container matching this CSS selector. Omit to scroll the page.
       * @minLength 1
       * @maxLength 2000
       */
      container?: string;
      /**
       * Maximum number of scroll steps. Stops early when the page stops changing.
       * @minimum 1
       * @maximum 50
       */
      maxScrolls?: number;
    }
  }

  export interface MonitorsSitemapTarget {
    /**
     * Use `sitemap` to watch a site for added or removed URLs.
     */
    type: 'sitemap';
    /**
     * Public HTTP(S) URL of the sitemap to watch.
     * @format uri
     */
    url: string;
    /**
     * Path patterns of URLs to track, such as `/blog/*`.
     * @maxItems 50
     */
    include?: Array<string>;
    /**
     * Path patterns of URLs to ignore, such as `/legal/*`.
     * @maxItems 50
     */
    exclude?: Array<string>;
    /**
     * Maximum number of URLs to track.
     * @default 5000
     * @minimum 1
     * @maximum 10000
     */
    max_urls?: number;
  }

  export interface MonitorsExtractTarget {
    /**
     * Use `extract` to watch structured data across selected pages.
     */
    type: 'extract';
    /**
     * Public HTTP(S) URL where page discovery starts, usually the site home page.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the pages and facts to track and the changes to report.
     * @minLength 1
     * @maxLength 2000
     */
    instructions: string;
    /**
     * JSON Schema for the data to extract, up to 20,000 characters; it also guides which pages are tracked. Defaults to a `summary` string and a `key_points` list.
     */
    schema?: Record<string, unknown>;
    /**
     * Maximum number of pages to track.
     * @default 10
     * @minimum 1
     * @maximum 50
     */
    max_pages?: number;
    /**
     * Maximum link depth from `url`. `0` tracks only the starting page.
     * @minimum 0
     * @maximum 10
     */
    max_depth?: number;
    /**
     * Also discover pages on subdomains of the site.
     * @default false
     */
    follow_subdomains?: boolean;
  }

  export interface MonitorsSearchTarget {
    /**
     * Use `search` to watch the web for new results about a topic.
     */
    type: 'search';
    /**
     * Web search query to run on every check. Supports `site:`, `-site:`, and quoted phrases.
     * @minLength 1
     * @maxLength 500
     */
    query: string;
    /**
     * Plain-language description of the new results that matter. Defaults to `query`. Not allowed with `exact` detection.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
  }

  export interface MonitorsExactChangeDetection {
    /**
     * Use `exact` to compare visible text, sitemap URLs, or search results.
     */
    type: 'exact';
  }

  export interface MonitorsSemanticChangeDetection {
    /**
     * Use `semantic` to report only changes that match the target's `instructions`.
     */
    type: 'semantic';
    /**
     * Minimum confidence a change needs to be reported. Higher values mean fewer, more certain alerts.
     * @default 0.75
     * @minimum 0
     * @maximum 1
     */
    confidence_threshold?: number;
  }

  export interface Schedule {
    /**
     * Use `interval` to run on a repeating schedule.
     */
    type: 'interval';
    /**
     * Number of `unit` periods between runs. The interval must be between 10 minutes and 1 year, so at least `10` with `minutes` and at most `365` with `days`.
     * @minimum 1
     * @maximum 525600
     */
    frequency: number;
    /**
     * Time unit for `frequency`.
     */
    unit: 'minutes' | 'hours' | 'days';
  }

  export interface Webhook {
    /**
     * Public HTTP(S) URL that receives events. Slack and GovSlack webhook URLs get formatted messages.
     * @format uri
     */
    url: string;
    /**
     * Events to send. Defaults to `change.detected`. Add `run.completed` to get a delivery after every completed run, including runs with no change.
     * @minItems 1
     * @maxItems 2
     */
    events?: Array<'change.detected' | 'run.completed'>;
    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: WebhooksAPI.RetryConfig;
  }
}

export interface MonitorCreateResponse {
  /**
   * Unique ID of the monitor.
   */
  id: string;
  /**
   * Monitor category. Always `web`.
   */
  mode: 'web';
  /**
   * Display name of the monitor.
   */
  name: string;
  /**
   * What to watch: a page, a sitemap, data extracted from a site, or web search results.
   */
  target:
    | MonitorCreateResponse.MonitorsPageTarget
    | MonitorCreateResponse.MonitorsSitemapTarget
    | MonitorCreateResponse.MonitorsExtractTarget
    | MonitorCreateResponse.MonitorsSearchTarget;
  /**
   * How changes are judged. Defaults to `semantic` for extract and search targets and for page targets with `instructions`; otherwise `exact`. Sitemap targets support only `exact`, and extract targets only `semantic`.
   */
  change_detection:
    | MonitorCreateResponse.MonitorsExactChangeDetection
    | MonitorCreateResponse.MonitorsSemanticChangeDetection;
  /**
   * `active` monitors run on schedule. `failed` monitors keep running after a failed run and return to `active` on the next success. `paused` monitors don't run until you set `status` to `active`; Context.dev also pauses monitors after repeated failures or credit shortfalls.
   */
  status: 'active' | 'paused' | 'failed';
  /**
   * When the monitor was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the monitor was last updated.
   * @format date-time
   */
  updated_at: string;
  /**
   * ID of the baseline run queued at creation. `null` if the baseline runs at the next scheduled time instead.
   */
  initial_run_id: string | null;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * How often the monitor runs. Defaults to once a day.
   */
  schedule?: MonitorCreateResponse.Schedule;
  /**
   * Webhook that receives monitor events. `null` when no webhook is configured.
   */
  webhook?: MonitorCreateResponse.Webhook | null;
  /**
   * When the most recent run ended. `null` until the first run ends.
   * @format date-time
   */
  last_run_at?: string | null;
  /**
   * When the monitor last detected a change. `null` until it detects one.
   * @format date-time
   */
  last_change_at?: string | null;
  /**
   * When the next scheduled run is due. `null` while paused.
   * @format date-time
   */
  next_run_at?: string | null;
  /**
   * Error from the most recent failed run. `null` when the last run succeeded.
   */
  last_error?: MonitorCreateResponse.LastError | null;
  /**
   * Details of failing webhook deliveries. `null` when deliveries succeed or no webhook is configured; cleared by the next successful delivery or a new webhook URL.
   */
  webhook_failure?: MonitorCreateResponse.WebhookFailure | null;
  /**
   * What the next run compares against. Returned only by `GET /monitors/{monitor_id}`; `null` until the first capture finishes or after the target changes.
   */
  baseline?:
    | MonitorCreateResponse.MonitorsPageBaseline
    | MonitorCreateResponse.MonitorsSitemapBaseline
    | MonitorCreateResponse.MonitorsExtractBaseline
    | MonitorCreateResponse.MonitorsSearchBaseline
    | null;
  /**
   * Labels for grouping monitors. Filter monitors, changes, and credit usage by tag.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Access policy IDs applied to every run.
   */
  policies?: Array<string>;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorCreateResponse.KeyMetadata;
}

export namespace MonitorCreateResponse {
  export interface MonitorsPageTarget {
    /**
     * Use `page` to watch one web page.
     */
    type: 'page';
    /**
     * Public HTTP(S) URL of the page to watch.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the changes that matter. Requires `semantic` detection, which is selected when `change_detection` is omitted.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
    /**
     * Collapse whitespace before comparing text, so spacing-only edits are not reported.
     * @default true
     */
    normalize_whitespace?: boolean;
    /**
     * CSS selectors for the regions to watch. Omit or leave empty to watch the main content. Changing it resets the baseline.
     * @maxItems 50
     */
    include_selectors?: Array<string>;
    /**
     * CSS selectors for regions to ignore, applied after `include_selectors`. Changing it resets the baseline.
     * @maxItems 50
     */
    exclude_selectors?: Array<string>;
    /**
     * Browser actions to run in order after the page loads and before each capture. Requires a paid plan. Changing it resets the baseline.
     * @maxItems 5
     */
    actions?: Array<
      | MonitorsPageTarget.WebScrapeWaitAction
      | MonitorsPageTarget.WebScrapePerformAction
      | MonitorsPageTarget.WebScrapeScrollAction
    > | null;
  }

  export namespace MonitorsPageTarget {
    export interface WebScrapeWaitAction {
      /**
       * Use `wait` to pause for a fixed duration.
       */
      do: 'wait';
      /**
       * Time to pause in milliseconds before the next action.
       * @minimum 0
       * @maximum 30000
       */
      timeMs: number;
    }

    export interface WebScrapePerformAction {
      /**
       * Use `perform` for a plain-language browser instruction.
       */
      do: 'perform';
      /**
       * One browser instruction, such as clicking a button or entering text.
       * @minLength 1
       * @maxLength 500
       */
      action: string;
    }

    export interface WebScrapeScrollAction {
      /**
       * Use `scroll` to move through the page or a container.
       */
      do: 'scroll';
      /**
       * Direction to scroll.
       */
      direction?: 'up' | 'down' | 'left' | 'right';
      /**
       * Distance per scroll: pixels, one `viewport`, or `max` to reach the end.
       */
      amount?: number | 'viewport' | 'max';
      /**
       * Scroll the first container matching this CSS selector. Omit to scroll the page.
       * @minLength 1
       * @maxLength 2000
       */
      container?: string;
      /**
       * Maximum number of scroll steps. Stops early when the page stops changing.
       * @minimum 1
       * @maximum 50
       */
      maxScrolls?: number;
    }
  }

  export interface MonitorsSitemapTarget {
    /**
     * Use `sitemap` to watch a site for added or removed URLs.
     */
    type: 'sitemap';
    /**
     * Public HTTP(S) URL of the sitemap to watch.
     * @format uri
     */
    url: string;
    /**
     * Path patterns of URLs to track, such as `/blog/*`.
     * @maxItems 50
     */
    include?: Array<string>;
    /**
     * Path patterns of URLs to ignore, such as `/legal/*`.
     * @maxItems 50
     */
    exclude?: Array<string>;
    /**
     * Maximum number of URLs to track.
     * @default 5000
     * @minimum 1
     * @maximum 10000
     */
    max_urls?: number;
  }

  export interface MonitorsExtractTarget {
    /**
     * Use `extract` to watch structured data across selected pages.
     */
    type: 'extract';
    /**
     * Public HTTP(S) URL where page discovery starts, usually the site home page.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the pages and facts to track and the changes to report.
     * @minLength 1
     * @maxLength 2000
     */
    instructions: string;
    /**
     * JSON Schema for the data to extract, up to 20,000 characters; it also guides which pages are tracked. Defaults to a `summary` string and a `key_points` list.
     */
    schema?: Record<string, unknown>;
    /**
     * Maximum number of pages to track.
     * @default 10
     * @minimum 1
     * @maximum 50
     */
    max_pages?: number;
    /**
     * Maximum link depth from `url`. `0` tracks only the starting page.
     * @minimum 0
     * @maximum 10
     */
    max_depth?: number;
    /**
     * Also discover pages on subdomains of the site.
     * @default false
     */
    follow_subdomains?: boolean;
  }

  export interface MonitorsSearchTarget {
    /**
     * Use `search` to watch the web for new results about a topic.
     */
    type: 'search';
    /**
     * Web search query to run on every check. Supports `site:`, `-site:`, and quoted phrases.
     * @minLength 1
     * @maxLength 500
     */
    query: string;
    /**
     * Plain-language description of the new results that matter. Defaults to `query`. Not allowed with `exact` detection.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
  }

  export interface MonitorsExactChangeDetection {
    /**
     * Use `exact` to compare visible text, sitemap URLs, or search results.
     */
    type: 'exact';
  }

  export interface MonitorsSemanticChangeDetection {
    /**
     * Use `semantic` to report only changes that match the target's `instructions`.
     */
    type: 'semantic';
    /**
     * Minimum confidence a change needs to be reported. Higher values mean fewer, more certain alerts.
     * @default 0.75
     * @minimum 0
     * @maximum 1
     */
    confidence_threshold?: number;
  }

  export interface Schedule {
    /**
     * Use `interval` to run on a repeating schedule.
     */
    type: 'interval';
    /**
     * Number of `unit` periods between runs. The interval must be between 10 minutes and 1 year, so at least `10` with `minutes` and at most `365` with `days`.
     * @minimum 1
     * @maximum 525600
     */
    frequency: number;
    /**
     * Time unit for `frequency`.
     */
    unit: 'minutes' | 'hours' | 'days';
  }

  export interface Webhook {
    /**
     * Public HTTP(S) URL that receives events. Slack and GovSlack webhook URLs get formatted messages.
     * @format uri
     */
    url: string;
    /**
     * Events to send. Defaults to `change.detected`. Add `run.completed` to get a delivery after every completed run, including runs with no change.
     * @minItems 1
     * @maxItems 2
     */
    events?: Array<'change.detected' | 'run.completed'>;
    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: WebhooksAPI.RetryConfig;
    /**
     * Signing secret for verifying deliveries, generated by Context.dev. Returned only to API keys with full access or the `monitors:write` permission.
     */
    secret?: string;
  }

  export interface LastError {
    /**
     * Machine-readable error code, such as `fetch_failed`.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }

  export interface WebhookFailure {
    /**
     * Number of failed delivery attempts in a row.
     * @minimum 1
     */
    consecutive_failures: number;
    /**
     * Outcome of the most recent failed delivery: `rejected` (non-2xx response), `failed` (no response), or `skipped_unsafe_url` (the URL isn't a safe public endpoint).
     */
    last_status: 'rejected' | 'failed' | 'skipped_unsafe_url';
    /**
     * Human-readable explanation of the most recent failure.
     */
    last_message: string;
    /**
     * When the most recent delivery failed.
     * @format date-time
     */
    last_failed_at: string;
  }

  export interface MonitorsPageBaseline {
    /**
     * Visible page text from the last capture.
     */
    text: string;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSitemapBaseline {
    /**
     * Normalized sitemap URLs from the last capture, sorted.
     */
    urls: Array<string>;
    /**
     * Number of URLs in the baseline.
     */
    url_count: number;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsExtractBaseline {
    /**
     * Latest extracted data, matching the target's `schema`. Refreshed at most once a day; `null` before the first capture.
     */
    data: unknown;
    /**
     * Pages the monitor tracks for changes.
     */
    urls_analyzed: Array<string>;
    /**
     * When `data` was last extracted.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSearchBaseline {
    /**
     * Search results from the last capture.
     */
    results: Array<MonitorsSearchBaseline.Result>;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export namespace MonitorsSearchBaseline {
    export interface Result {
      /**
       * URL of the result.
       * @format uri
       */
      url: string;
      /**
       * Title of the result.
       */
      title: string;
      /**
       * Result snippet.
       */
      description: string;
      /**
       * When the result was published. `null` when unknown.
       * @format date-time
       */
      published_at: string | null;
    }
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

export interface MonitorRetrieveResponse {
  /**
   * Unique ID of the monitor.
   */
  id: string;
  /**
   * Monitor category. Always `web`.
   */
  mode: 'web';
  /**
   * Display name of the monitor.
   */
  name: string;
  /**
   * What to watch: a page, a sitemap, data extracted from a site, or web search results.
   */
  target:
    | MonitorRetrieveResponse.MonitorsPageTarget
    | MonitorRetrieveResponse.MonitorsSitemapTarget
    | MonitorRetrieveResponse.MonitorsExtractTarget
    | MonitorRetrieveResponse.MonitorsSearchTarget;
  /**
   * How changes are judged. Defaults to `semantic` for extract and search targets and for page targets with `instructions`; otherwise `exact`. Sitemap targets support only `exact`, and extract targets only `semantic`.
   */
  change_detection:
    | MonitorRetrieveResponse.MonitorsExactChangeDetection
    | MonitorRetrieveResponse.MonitorsSemanticChangeDetection;
  /**
   * `active` monitors run on schedule. `failed` monitors keep running after a failed run and return to `active` on the next success. `paused` monitors don't run until you set `status` to `active`; Context.dev also pauses monitors after repeated failures or credit shortfalls.
   */
  status: 'active' | 'paused' | 'failed';
  /**
   * When the monitor was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the monitor was last updated.
   * @format date-time
   */
  updated_at: string;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * How often the monitor runs. Defaults to once a day.
   */
  schedule?: MonitorRetrieveResponse.Schedule;
  /**
   * Webhook that receives monitor events. `null` when no webhook is configured.
   */
  webhook?: MonitorRetrieveResponse.Webhook | null;
  /**
   * When the most recent run ended. `null` until the first run ends.
   * @format date-time
   */
  last_run_at?: string | null;
  /**
   * When the monitor last detected a change. `null` until it detects one.
   * @format date-time
   */
  last_change_at?: string | null;
  /**
   * When the next scheduled run is due. `null` while paused.
   * @format date-time
   */
  next_run_at?: string | null;
  /**
   * Error from the most recent failed run. `null` when the last run succeeded.
   */
  last_error?: MonitorRetrieveResponse.LastError | null;
  /**
   * Details of failing webhook deliveries. `null` when deliveries succeed or no webhook is configured; cleared by the next successful delivery or a new webhook URL.
   */
  webhook_failure?: MonitorRetrieveResponse.WebhookFailure | null;
  /**
   * What the next run compares against. Returned only by `GET /monitors/{monitor_id}`; `null` until the first capture finishes or after the target changes.
   */
  baseline?:
    | MonitorRetrieveResponse.MonitorsPageBaseline
    | MonitorRetrieveResponse.MonitorsSitemapBaseline
    | MonitorRetrieveResponse.MonitorsExtractBaseline
    | MonitorRetrieveResponse.MonitorsSearchBaseline
    | null;
  /**
   * Labels for grouping monitors. Filter monitors, changes, and credit usage by tag.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Access policy IDs applied to every run.
   */
  policies?: Array<string>;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorRetrieveResponse.KeyMetadata;
}

export namespace MonitorRetrieveResponse {
  export interface MonitorsPageTarget {
    /**
     * Use `page` to watch one web page.
     */
    type: 'page';
    /**
     * Public HTTP(S) URL of the page to watch.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the changes that matter. Requires `semantic` detection, which is selected when `change_detection` is omitted.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
    /**
     * Collapse whitespace before comparing text, so spacing-only edits are not reported.
     * @default true
     */
    normalize_whitespace?: boolean;
    /**
     * CSS selectors for the regions to watch. Omit or leave empty to watch the main content. Changing it resets the baseline.
     * @maxItems 50
     */
    include_selectors?: Array<string>;
    /**
     * CSS selectors for regions to ignore, applied after `include_selectors`. Changing it resets the baseline.
     * @maxItems 50
     */
    exclude_selectors?: Array<string>;
    /**
     * Browser actions to run in order after the page loads and before each capture. Requires a paid plan. Changing it resets the baseline.
     * @maxItems 5
     */
    actions?: Array<
      | MonitorsPageTarget.WebScrapeWaitAction
      | MonitorsPageTarget.WebScrapePerformAction
      | MonitorsPageTarget.WebScrapeScrollAction
    > | null;
  }

  export namespace MonitorsPageTarget {
    export interface WebScrapeWaitAction {
      /**
       * Use `wait` to pause for a fixed duration.
       */
      do: 'wait';
      /**
       * Time to pause in milliseconds before the next action.
       * @minimum 0
       * @maximum 30000
       */
      timeMs: number;
    }

    export interface WebScrapePerformAction {
      /**
       * Use `perform` for a plain-language browser instruction.
       */
      do: 'perform';
      /**
       * One browser instruction, such as clicking a button or entering text.
       * @minLength 1
       * @maxLength 500
       */
      action: string;
    }

    export interface WebScrapeScrollAction {
      /**
       * Use `scroll` to move through the page or a container.
       */
      do: 'scroll';
      /**
       * Direction to scroll.
       */
      direction?: 'up' | 'down' | 'left' | 'right';
      /**
       * Distance per scroll: pixels, one `viewport`, or `max` to reach the end.
       */
      amount?: number | 'viewport' | 'max';
      /**
       * Scroll the first container matching this CSS selector. Omit to scroll the page.
       * @minLength 1
       * @maxLength 2000
       */
      container?: string;
      /**
       * Maximum number of scroll steps. Stops early when the page stops changing.
       * @minimum 1
       * @maximum 50
       */
      maxScrolls?: number;
    }
  }

  export interface MonitorsSitemapTarget {
    /**
     * Use `sitemap` to watch a site for added or removed URLs.
     */
    type: 'sitemap';
    /**
     * Public HTTP(S) URL of the sitemap to watch.
     * @format uri
     */
    url: string;
    /**
     * Path patterns of URLs to track, such as `/blog/*`.
     * @maxItems 50
     */
    include?: Array<string>;
    /**
     * Path patterns of URLs to ignore, such as `/legal/*`.
     * @maxItems 50
     */
    exclude?: Array<string>;
    /**
     * Maximum number of URLs to track.
     * @default 5000
     * @minimum 1
     * @maximum 10000
     */
    max_urls?: number;
  }

  export interface MonitorsExtractTarget {
    /**
     * Use `extract` to watch structured data across selected pages.
     */
    type: 'extract';
    /**
     * Public HTTP(S) URL where page discovery starts, usually the site home page.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the pages and facts to track and the changes to report.
     * @minLength 1
     * @maxLength 2000
     */
    instructions: string;
    /**
     * JSON Schema for the data to extract, up to 20,000 characters; it also guides which pages are tracked. Defaults to a `summary` string and a `key_points` list.
     */
    schema?: Record<string, unknown>;
    /**
     * Maximum number of pages to track.
     * @default 10
     * @minimum 1
     * @maximum 50
     */
    max_pages?: number;
    /**
     * Maximum link depth from `url`. `0` tracks only the starting page.
     * @minimum 0
     * @maximum 10
     */
    max_depth?: number;
    /**
     * Also discover pages on subdomains of the site.
     * @default false
     */
    follow_subdomains?: boolean;
  }

  export interface MonitorsSearchTarget {
    /**
     * Use `search` to watch the web for new results about a topic.
     */
    type: 'search';
    /**
     * Web search query to run on every check. Supports `site:`, `-site:`, and quoted phrases.
     * @minLength 1
     * @maxLength 500
     */
    query: string;
    /**
     * Plain-language description of the new results that matter. Defaults to `query`. Not allowed with `exact` detection.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
  }

  export interface MonitorsExactChangeDetection {
    /**
     * Use `exact` to compare visible text, sitemap URLs, or search results.
     */
    type: 'exact';
  }

  export interface MonitorsSemanticChangeDetection {
    /**
     * Use `semantic` to report only changes that match the target's `instructions`.
     */
    type: 'semantic';
    /**
     * Minimum confidence a change needs to be reported. Higher values mean fewer, more certain alerts.
     * @default 0.75
     * @minimum 0
     * @maximum 1
     */
    confidence_threshold?: number;
  }

  export interface Schedule {
    /**
     * Use `interval` to run on a repeating schedule.
     */
    type: 'interval';
    /**
     * Number of `unit` periods between runs. The interval must be between 10 minutes and 1 year, so at least `10` with `minutes` and at most `365` with `days`.
     * @minimum 1
     * @maximum 525600
     */
    frequency: number;
    /**
     * Time unit for `frequency`.
     */
    unit: 'minutes' | 'hours' | 'days';
  }

  export interface Webhook {
    /**
     * Public HTTP(S) URL that receives events. Slack and GovSlack webhook URLs get formatted messages.
     * @format uri
     */
    url: string;
    /**
     * Events to send. Defaults to `change.detected`. Add `run.completed` to get a delivery after every completed run, including runs with no change.
     * @minItems 1
     * @maxItems 2
     */
    events?: Array<'change.detected' | 'run.completed'>;
    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: WebhooksAPI.RetryConfig;
    /**
     * Signing secret for verifying deliveries, generated by Context.dev. Returned only to API keys with full access or the `monitors:write` permission.
     */
    secret?: string;
  }

  export interface LastError {
    /**
     * Machine-readable error code, such as `fetch_failed`.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }

  export interface WebhookFailure {
    /**
     * Number of failed delivery attempts in a row.
     * @minimum 1
     */
    consecutive_failures: number;
    /**
     * Outcome of the most recent failed delivery: `rejected` (non-2xx response), `failed` (no response), or `skipped_unsafe_url` (the URL isn't a safe public endpoint).
     */
    last_status: 'rejected' | 'failed' | 'skipped_unsafe_url';
    /**
     * Human-readable explanation of the most recent failure.
     */
    last_message: string;
    /**
     * When the most recent delivery failed.
     * @format date-time
     */
    last_failed_at: string;
  }

  export interface MonitorsPageBaseline {
    /**
     * Visible page text from the last capture.
     */
    text: string;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSitemapBaseline {
    /**
     * Normalized sitemap URLs from the last capture, sorted.
     */
    urls: Array<string>;
    /**
     * Number of URLs in the baseline.
     */
    url_count: number;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsExtractBaseline {
    /**
     * Latest extracted data, matching the target's `schema`. Refreshed at most once a day; `null` before the first capture.
     */
    data: unknown;
    /**
     * Pages the monitor tracks for changes.
     */
    urls_analyzed: Array<string>;
    /**
     * When `data` was last extracted.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSearchBaseline {
    /**
     * Search results from the last capture.
     */
    results: Array<MonitorsSearchBaseline.Result>;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export namespace MonitorsSearchBaseline {
    export interface Result {
      /**
       * URL of the result.
       * @format uri
       */
      url: string;
      /**
       * Title of the result.
       */
      title: string;
      /**
       * Result snippet.
       */
      description: string;
      /**
       * When the result was published. `null` when unknown.
       * @format date-time
       */
      published_at: string | null;
    }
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

export interface MonitorUpdateParams {
  /**
   * Display name for the monitor.
   * @minLength 1
   * @maxLength 200
   */
  name?: string;
  /**
   * Set `paused` to stop scheduled runs or `active` to resume them. A resumed monitor runs promptly instead of waiting a full interval.
   */
  status?: 'active' | 'paused';
  /**
   * What to watch: a page, a sitemap, data extracted from a site, or web search results.
   */
  target?:
    | MonitorUpdateParams.MonitorsPageTarget
    | MonitorUpdateParams.MonitorsSitemapTarget
    | MonitorUpdateParams.MonitorsExtractTarget
    | MonitorUpdateParams.MonitorsSearchTarget;
  /**
   * How changes are judged. Defaults to `semantic` for extract and search targets and for page targets with `instructions`; otherwise `exact`. Sitemap targets support only `exact`, and extract targets only `semantic`.
   */
  change_detection?:
    | MonitorUpdateParams.MonitorsExactChangeDetection
    | MonitorUpdateParams.MonitorsSemanticChangeDetection;
  /**
   * How often the monitor runs. Defaults to once a day.
   */
  schedule?: MonitorUpdateParams.Schedule;
  /**
   * Set to `null` to remove the webhook. Changing `url` generates a new secret.
   */
  webhook?: MonitorUpdateParams.Webhook | null;
  /**
   * Labels for grouping monitors. Filter monitors, changes, and credit usage by tag.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Access policy IDs to apply to every run, or an empty list to remove them. Requires access policies enabled for your organization; otherwise returns `ACCESS_POLICIES_NOT_ENABLED`.
   */
  policies?: Array<string>;
}

export namespace MonitorUpdateParams {
  export interface MonitorsPageTarget {
    /**
     * Use `page` to watch one web page.
     */
    type: 'page';
    /**
     * Public HTTP(S) URL of the page to watch.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the changes that matter. Requires `semantic` detection, which is selected when `change_detection` is omitted.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
    /**
     * Collapse whitespace before comparing text, so spacing-only edits are not reported.
     * @default true
     */
    normalize_whitespace?: boolean;
    /**
     * CSS selectors for the regions to watch. Omit or leave empty to watch the main content. Changing it resets the baseline.
     * @maxItems 50
     */
    include_selectors?: Array<string>;
    /**
     * CSS selectors for regions to ignore, applied after `include_selectors`. Changing it resets the baseline.
     * @maxItems 50
     */
    exclude_selectors?: Array<string>;
    /**
     * Browser actions to run in order after the page loads and before each capture. Requires a paid plan. Changing it resets the baseline.
     * @maxItems 5
     */
    actions?: Array<
      | MonitorsPageTarget.WebScrapeWaitAction
      | MonitorsPageTarget.WebScrapePerformAction
      | MonitorsPageTarget.WebScrapeScrollAction
    > | null;
  }

  export namespace MonitorsPageTarget {
    export interface WebScrapeWaitAction {
      /**
       * Use `wait` to pause for a fixed duration.
       */
      do: 'wait';
      /**
       * Time to pause in milliseconds before the next action.
       * @minimum 0
       * @maximum 30000
       */
      timeMs: number;
    }

    export interface WebScrapePerformAction {
      /**
       * Use `perform` for a plain-language browser instruction.
       */
      do: 'perform';
      /**
       * One browser instruction, such as clicking a button or entering text.
       * @minLength 1
       * @maxLength 500
       */
      action: string;
    }

    export interface WebScrapeScrollAction {
      /**
       * Use `scroll` to move through the page or a container.
       */
      do: 'scroll';
      /**
       * Direction to scroll.
       */
      direction?: 'up' | 'down' | 'left' | 'right';
      /**
       * Distance per scroll: pixels, one `viewport`, or `max` to reach the end.
       */
      amount?: number | 'viewport' | 'max';
      /**
       * Scroll the first container matching this CSS selector. Omit to scroll the page.
       * @minLength 1
       * @maxLength 2000
       */
      container?: string;
      /**
       * Maximum number of scroll steps. Stops early when the page stops changing.
       * @minimum 1
       * @maximum 50
       */
      maxScrolls?: number;
    }
  }

  export interface MonitorsSitemapTarget {
    /**
     * Use `sitemap` to watch a site for added or removed URLs.
     */
    type: 'sitemap';
    /**
     * Public HTTP(S) URL of the sitemap to watch.
     * @format uri
     */
    url: string;
    /**
     * Path patterns of URLs to track, such as `/blog/*`.
     * @maxItems 50
     */
    include?: Array<string>;
    /**
     * Path patterns of URLs to ignore, such as `/legal/*`.
     * @maxItems 50
     */
    exclude?: Array<string>;
    /**
     * Maximum number of URLs to track.
     * @default 5000
     * @minimum 1
     * @maximum 10000
     */
    max_urls?: number;
  }

  export interface MonitorsExtractTarget {
    /**
     * Use `extract` to watch structured data across selected pages.
     */
    type: 'extract';
    /**
     * Public HTTP(S) URL where page discovery starts, usually the site home page.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the pages and facts to track and the changes to report.
     * @minLength 1
     * @maxLength 2000
     */
    instructions: string;
    /**
     * JSON Schema for the data to extract, up to 20,000 characters; it also guides which pages are tracked. Defaults to a `summary` string and a `key_points` list.
     */
    schema?: Record<string, unknown>;
    /**
     * Maximum number of pages to track.
     * @default 10
     * @minimum 1
     * @maximum 50
     */
    max_pages?: number;
    /**
     * Maximum link depth from `url`. `0` tracks only the starting page.
     * @minimum 0
     * @maximum 10
     */
    max_depth?: number;
    /**
     * Also discover pages on subdomains of the site.
     * @default false
     */
    follow_subdomains?: boolean;
  }

  export interface MonitorsSearchTarget {
    /**
     * Use `search` to watch the web for new results about a topic.
     */
    type: 'search';
    /**
     * Web search query to run on every check. Supports `site:`, `-site:`, and quoted phrases.
     * @minLength 1
     * @maxLength 500
     */
    query: string;
    /**
     * Plain-language description of the new results that matter. Defaults to `query`. Not allowed with `exact` detection.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
  }

  export interface MonitorsExactChangeDetection {
    /**
     * Use `exact` to compare visible text, sitemap URLs, or search results.
     */
    type: 'exact';
  }

  export interface MonitorsSemanticChangeDetection {
    /**
     * Use `semantic` to report only changes that match the target's `instructions`.
     */
    type: 'semantic';
    /**
     * Minimum confidence a change needs to be reported. Higher values mean fewer, more certain alerts.
     * @default 0.75
     * @minimum 0
     * @maximum 1
     */
    confidence_threshold?: number;
  }

  export interface Schedule {
    /**
     * Use `interval` to run on a repeating schedule.
     */
    type: 'interval';
    /**
     * Number of `unit` periods between runs. The interval must be between 10 minutes and 1 year, so at least `10` with `minutes` and at most `365` with `days`.
     * @minimum 1
     * @maximum 525600
     */
    frequency: number;
    /**
     * Time unit for `frequency`.
     */
    unit: 'minutes' | 'hours' | 'days';
  }

  export interface Webhook {
    /**
     * Public HTTP(S) URL that receives events. Slack and GovSlack webhook URLs get formatted messages.
     * @format uri
     */
    url: string;
    /**
     * Events to send. Defaults to `change.detected`. Add `run.completed` to get a delivery after every completed run, including runs with no change.
     * @minItems 1
     * @maxItems 2
     */
    events?: Array<'change.detected' | 'run.completed'>;
    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: WebhooksAPI.RetryConfig;
  }
}

export interface MonitorUpdateResponse {
  /**
   * Unique ID of the monitor.
   */
  id: string;
  /**
   * Monitor category. Always `web`.
   */
  mode: 'web';
  /**
   * Display name of the monitor.
   */
  name: string;
  /**
   * What to watch: a page, a sitemap, data extracted from a site, or web search results.
   */
  target:
    | MonitorUpdateResponse.MonitorsPageTarget
    | MonitorUpdateResponse.MonitorsSitemapTarget
    | MonitorUpdateResponse.MonitorsExtractTarget
    | MonitorUpdateResponse.MonitorsSearchTarget;
  /**
   * How changes are judged. Defaults to `semantic` for extract and search targets and for page targets with `instructions`; otherwise `exact`. Sitemap targets support only `exact`, and extract targets only `semantic`.
   */
  change_detection:
    | MonitorUpdateResponse.MonitorsExactChangeDetection
    | MonitorUpdateResponse.MonitorsSemanticChangeDetection;
  /**
   * `active` monitors run on schedule. `failed` monitors keep running after a failed run and return to `active` on the next success. `paused` monitors don't run until you set `status` to `active`; Context.dev also pauses monitors after repeated failures or credit shortfalls.
   */
  status: 'active' | 'paused' | 'failed';
  /**
   * When the monitor was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the monitor was last updated.
   * @format date-time
   */
  updated_at: string;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * How often the monitor runs. Defaults to once a day.
   */
  schedule?: MonitorUpdateResponse.Schedule;
  /**
   * Webhook that receives monitor events. `null` when no webhook is configured.
   */
  webhook?: MonitorUpdateResponse.Webhook | null;
  /**
   * When the most recent run ended. `null` until the first run ends.
   * @format date-time
   */
  last_run_at?: string | null;
  /**
   * When the monitor last detected a change. `null` until it detects one.
   * @format date-time
   */
  last_change_at?: string | null;
  /**
   * When the next scheduled run is due. `null` while paused.
   * @format date-time
   */
  next_run_at?: string | null;
  /**
   * Error from the most recent failed run. `null` when the last run succeeded.
   */
  last_error?: MonitorUpdateResponse.LastError | null;
  /**
   * Details of failing webhook deliveries. `null` when deliveries succeed or no webhook is configured; cleared by the next successful delivery or a new webhook URL.
   */
  webhook_failure?: MonitorUpdateResponse.WebhookFailure | null;
  /**
   * What the next run compares against. Returned only by `GET /monitors/{monitor_id}`; `null` until the first capture finishes or after the target changes.
   */
  baseline?:
    | MonitorUpdateResponse.MonitorsPageBaseline
    | MonitorUpdateResponse.MonitorsSitemapBaseline
    | MonitorUpdateResponse.MonitorsExtractBaseline
    | MonitorUpdateResponse.MonitorsSearchBaseline
    | null;
  /**
   * Labels for grouping monitors. Filter monitors, changes, and credit usage by tag.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Access policy IDs applied to every run.
   */
  policies?: Array<string>;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorUpdateResponse.KeyMetadata;
}

export namespace MonitorUpdateResponse {
  export interface MonitorsPageTarget {
    /**
     * Use `page` to watch one web page.
     */
    type: 'page';
    /**
     * Public HTTP(S) URL of the page to watch.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the changes that matter. Requires `semantic` detection, which is selected when `change_detection` is omitted.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
    /**
     * Collapse whitespace before comparing text, so spacing-only edits are not reported.
     * @default true
     */
    normalize_whitespace?: boolean;
    /**
     * CSS selectors for the regions to watch. Omit or leave empty to watch the main content. Changing it resets the baseline.
     * @maxItems 50
     */
    include_selectors?: Array<string>;
    /**
     * CSS selectors for regions to ignore, applied after `include_selectors`. Changing it resets the baseline.
     * @maxItems 50
     */
    exclude_selectors?: Array<string>;
    /**
     * Browser actions to run in order after the page loads and before each capture. Requires a paid plan. Changing it resets the baseline.
     * @maxItems 5
     */
    actions?: Array<
      | MonitorsPageTarget.WebScrapeWaitAction
      | MonitorsPageTarget.WebScrapePerformAction
      | MonitorsPageTarget.WebScrapeScrollAction
    > | null;
  }

  export namespace MonitorsPageTarget {
    export interface WebScrapeWaitAction {
      /**
       * Use `wait` to pause for a fixed duration.
       */
      do: 'wait';
      /**
       * Time to pause in milliseconds before the next action.
       * @minimum 0
       * @maximum 30000
       */
      timeMs: number;
    }

    export interface WebScrapePerformAction {
      /**
       * Use `perform` for a plain-language browser instruction.
       */
      do: 'perform';
      /**
       * One browser instruction, such as clicking a button or entering text.
       * @minLength 1
       * @maxLength 500
       */
      action: string;
    }

    export interface WebScrapeScrollAction {
      /**
       * Use `scroll` to move through the page or a container.
       */
      do: 'scroll';
      /**
       * Direction to scroll.
       */
      direction?: 'up' | 'down' | 'left' | 'right';
      /**
       * Distance per scroll: pixels, one `viewport`, or `max` to reach the end.
       */
      amount?: number | 'viewport' | 'max';
      /**
       * Scroll the first container matching this CSS selector. Omit to scroll the page.
       * @minLength 1
       * @maxLength 2000
       */
      container?: string;
      /**
       * Maximum number of scroll steps. Stops early when the page stops changing.
       * @minimum 1
       * @maximum 50
       */
      maxScrolls?: number;
    }
  }

  export interface MonitorsSitemapTarget {
    /**
     * Use `sitemap` to watch a site for added or removed URLs.
     */
    type: 'sitemap';
    /**
     * Public HTTP(S) URL of the sitemap to watch.
     * @format uri
     */
    url: string;
    /**
     * Path patterns of URLs to track, such as `/blog/*`.
     * @maxItems 50
     */
    include?: Array<string>;
    /**
     * Path patterns of URLs to ignore, such as `/legal/*`.
     * @maxItems 50
     */
    exclude?: Array<string>;
    /**
     * Maximum number of URLs to track.
     * @default 5000
     * @minimum 1
     * @maximum 10000
     */
    max_urls?: number;
  }

  export interface MonitorsExtractTarget {
    /**
     * Use `extract` to watch structured data across selected pages.
     */
    type: 'extract';
    /**
     * Public HTTP(S) URL where page discovery starts, usually the site home page.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the pages and facts to track and the changes to report.
     * @minLength 1
     * @maxLength 2000
     */
    instructions: string;
    /**
     * JSON Schema for the data to extract, up to 20,000 characters; it also guides which pages are tracked. Defaults to a `summary` string and a `key_points` list.
     */
    schema?: Record<string, unknown>;
    /**
     * Maximum number of pages to track.
     * @default 10
     * @minimum 1
     * @maximum 50
     */
    max_pages?: number;
    /**
     * Maximum link depth from `url`. `0` tracks only the starting page.
     * @minimum 0
     * @maximum 10
     */
    max_depth?: number;
    /**
     * Also discover pages on subdomains of the site.
     * @default false
     */
    follow_subdomains?: boolean;
  }

  export interface MonitorsSearchTarget {
    /**
     * Use `search` to watch the web for new results about a topic.
     */
    type: 'search';
    /**
     * Web search query to run on every check. Supports `site:`, `-site:`, and quoted phrases.
     * @minLength 1
     * @maxLength 500
     */
    query: string;
    /**
     * Plain-language description of the new results that matter. Defaults to `query`. Not allowed with `exact` detection.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
  }

  export interface MonitorsExactChangeDetection {
    /**
     * Use `exact` to compare visible text, sitemap URLs, or search results.
     */
    type: 'exact';
  }

  export interface MonitorsSemanticChangeDetection {
    /**
     * Use `semantic` to report only changes that match the target's `instructions`.
     */
    type: 'semantic';
    /**
     * Minimum confidence a change needs to be reported. Higher values mean fewer, more certain alerts.
     * @default 0.75
     * @minimum 0
     * @maximum 1
     */
    confidence_threshold?: number;
  }

  export interface Schedule {
    /**
     * Use `interval` to run on a repeating schedule.
     */
    type: 'interval';
    /**
     * Number of `unit` periods between runs. The interval must be between 10 minutes and 1 year, so at least `10` with `minutes` and at most `365` with `days`.
     * @minimum 1
     * @maximum 525600
     */
    frequency: number;
    /**
     * Time unit for `frequency`.
     */
    unit: 'minutes' | 'hours' | 'days';
  }

  export interface Webhook {
    /**
     * Public HTTP(S) URL that receives events. Slack and GovSlack webhook URLs get formatted messages.
     * @format uri
     */
    url: string;
    /**
     * Events to send. Defaults to `change.detected`. Add `run.completed` to get a delivery after every completed run, including runs with no change.
     * @minItems 1
     * @maxItems 2
     */
    events?: Array<'change.detected' | 'run.completed'>;
    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: WebhooksAPI.RetryConfig;
    /**
     * Signing secret for verifying deliveries, generated by Context.dev. Returned only to API keys with full access or the `monitors:write` permission.
     */
    secret?: string;
  }

  export interface LastError {
    /**
     * Machine-readable error code, such as `fetch_failed`.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }

  export interface WebhookFailure {
    /**
     * Number of failed delivery attempts in a row.
     * @minimum 1
     */
    consecutive_failures: number;
    /**
     * Outcome of the most recent failed delivery: `rejected` (non-2xx response), `failed` (no response), or `skipped_unsafe_url` (the URL isn't a safe public endpoint).
     */
    last_status: 'rejected' | 'failed' | 'skipped_unsafe_url';
    /**
     * Human-readable explanation of the most recent failure.
     */
    last_message: string;
    /**
     * When the most recent delivery failed.
     * @format date-time
     */
    last_failed_at: string;
  }

  export interface MonitorsPageBaseline {
    /**
     * Visible page text from the last capture.
     */
    text: string;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSitemapBaseline {
    /**
     * Normalized sitemap URLs from the last capture, sorted.
     */
    urls: Array<string>;
    /**
     * Number of URLs in the baseline.
     */
    url_count: number;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsExtractBaseline {
    /**
     * Latest extracted data, matching the target's `schema`. Refreshed at most once a day; `null` before the first capture.
     */
    data: unknown;
    /**
     * Pages the monitor tracks for changes.
     */
    urls_analyzed: Array<string>;
    /**
     * When `data` was last extracted.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSearchBaseline {
    /**
     * Search results from the last capture.
     */
    results: Array<MonitorsSearchBaseline.Result>;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export namespace MonitorsSearchBaseline {
    export interface Result {
      /**
       * URL of the result.
       * @format uri
       */
      url: string;
      /**
       * Title of the result.
       */
      title: string;
      /**
       * Result snippet.
       */
      description: string;
      /**
       * When the result was published. `null` when unknown.
       * @format date-time
       */
      published_at: string | null;
    }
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

export interface MonitorListParams {
  /**
   * Text to search for in the fields listed in `search_by`.
   * @maxLength 200
   */
  q?: string;
  /**
   * Comma-separated fields to search with `q`. Defaults to all fields. For search targets, `url` matches the target's `query`.
   */
  search_by?: Array<'name' | 'url' | 'instructions' | 'tags'> | null;
  /**
   * How `q` matches. `prefix` matches the start of words and tolerates one typo, for search as you type; `exact` matches whole words only. Defaults to `prefix`.
   */
  search_type?: 'exact' | 'prefix';
  /**
   * Filter by monitor status.
   */
  status?: 'active' | 'paused' | 'failed';
  /**
   * Filter by target type.
   */
  target_type?: 'page' | 'sitemap' | 'extract' | 'search';
  /**
   * Filter by change detection type.
   */
  change_detection_type?: 'exact' | 'semantic';
  /**
   * Comma-separated tags. Returns monitors that have any of them.
   * @maxItems 20
   */
  tags?: Array<string> | null;
  /**
   * Maximum number of monitors to return per page. Defaults to 25.
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;
}

export interface MonitorListResponse {
  /**
   * Monitors on this page.
   */
  data: Array<MonitorListResponse.Data>;
  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor: string | null;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorListResponse.KeyMetadata;
}

export namespace MonitorListResponse {
  export interface Data {
    /**
     * Unique ID of the monitor.
     */
    id: string;
    /**
     * Monitor category. Always `web`.
     */
    mode: 'web';
    /**
     * Display name of the monitor.
     */
    name: string;
    /**
     * What to watch: a page, a sitemap, data extracted from a site, or web search results.
     */
    target:
      | Data.MonitorsPageTarget
      | Data.MonitorsSitemapTarget
      | Data.MonitorsExtractTarget
      | Data.MonitorsSearchTarget;
    /**
     * How changes are judged. Defaults to `semantic` for extract and search targets and for page targets with `instructions`; otherwise `exact`. Sitemap targets support only `exact`, and extract targets only `semantic`.
     */
    change_detection: Data.MonitorsExactChangeDetection | Data.MonitorsSemanticChangeDetection;
    /**
     * How often the monitor runs. Defaults to once a day.
     */
    schedule: Data.Schedule;
    /**
     * `active` monitors run on schedule. `failed` monitors keep running after a failed run and return to `active` on the next success. `paused` monitors don't run until you set `status` to `active`; Context.dev also pauses monitors after repeated failures or credit shortfalls.
     */
    status: 'active' | 'paused' | 'failed';
    /**
     * When the monitor was created.
     * @format date-time
     */
    created_at: string;
    /**
     * When the monitor was last updated.
     * @format date-time
     */
    updated_at: string;
    /**
     * Webhook that receives monitor events. `null` when no webhook is configured.
     */
    webhook?: Data.Webhook | null;
    /**
     * When the most recent run ended. `null` until the first run ends.
     * @format date-time
     */
    last_run_at?: string | null;
    /**
     * When the monitor last detected a change. `null` until it detects one.
     * @format date-time
     */
    last_change_at?: string | null;
    /**
     * When the next scheduled run is due. `null` while paused.
     * @format date-time
     */
    next_run_at?: string | null;
    /**
     * Error from the most recent failed run. `null` when the last run succeeded.
     */
    last_error?: Data.LastError | null;
    /**
     * Details of failing webhook deliveries. `null` when deliveries succeed or no webhook is configured; cleared by the next successful delivery or a new webhook URL.
     */
    webhook_failure?: Data.WebhookFailure | null;
    /**
     * What the next run compares against. Returned only by `GET /monitors/{monitor_id}`; `null` until the first capture finishes or after the target changes.
     */
    baseline?:
      | Data.MonitorsPageBaseline
      | Data.MonitorsSitemapBaseline
      | Data.MonitorsExtractBaseline
      | Data.MonitorsSearchBaseline
      | null;
    /**
     * Labels for grouping monitors. Filter monitors, changes, and credit usage by tag.
     * @maxItems 20
     */
    tags?: Array<string>;
    /**
     * Access policy IDs applied to every run.
     */
    policies?: Array<string>;
  }

  export namespace Data {
    export interface MonitorsPageTarget {
      /**
       * Use `page` to watch one web page.
       */
      type: 'page';
      /**
       * Public HTTP(S) URL of the page to watch.
       * @format uri
       */
      url: string;
      /**
       * Plain-language description of the changes that matter. Requires `semantic` detection, which is selected when `change_detection` is omitted.
       * @minLength 1
       * @maxLength 2000
       */
      instructions?: string;
      /**
       * Collapse whitespace before comparing text, so spacing-only edits are not reported.
       * @default true
       */
      normalize_whitespace?: boolean;
      /**
       * CSS selectors for the regions to watch. Omit or leave empty to watch the main content. Changing it resets the baseline.
       * @maxItems 50
       */
      include_selectors?: Array<string>;
      /**
       * CSS selectors for regions to ignore, applied after `include_selectors`. Changing it resets the baseline.
       * @maxItems 50
       */
      exclude_selectors?: Array<string>;
      /**
       * Browser actions to run in order after the page loads and before each capture. Requires a paid plan. Changing it resets the baseline.
       * @maxItems 5
       */
      actions?: Array<
        | MonitorsPageTarget.WebScrapeWaitAction
        | MonitorsPageTarget.WebScrapePerformAction
        | MonitorsPageTarget.WebScrapeScrollAction
      > | null;
    }

    export namespace MonitorsPageTarget {
      export interface WebScrapeWaitAction {
        /**
         * Use `wait` to pause for a fixed duration.
         */
        do: 'wait';
        /**
         * Time to pause in milliseconds before the next action.
         * @minimum 0
         * @maximum 30000
         */
        timeMs: number;
      }

      export interface WebScrapePerformAction {
        /**
         * Use `perform` for a plain-language browser instruction.
         */
        do: 'perform';
        /**
         * One browser instruction, such as clicking a button or entering text.
         * @minLength 1
         * @maxLength 500
         */
        action: string;
      }

      export interface WebScrapeScrollAction {
        /**
         * Use `scroll` to move through the page or a container.
         */
        do: 'scroll';
        /**
         * Direction to scroll.
         */
        direction?: 'up' | 'down' | 'left' | 'right';
        /**
         * Distance per scroll: pixels, one `viewport`, or `max` to reach the end.
         */
        amount?: number | 'viewport' | 'max';
        /**
         * Scroll the first container matching this CSS selector. Omit to scroll the page.
         * @minLength 1
         * @maxLength 2000
         */
        container?: string;
        /**
         * Maximum number of scroll steps. Stops early when the page stops changing.
         * @minimum 1
         * @maximum 50
         */
        maxScrolls?: number;
      }
    }

    export interface MonitorsSitemapTarget {
      /**
       * Use `sitemap` to watch a site for added or removed URLs.
       */
      type: 'sitemap';
      /**
       * Public HTTP(S) URL of the sitemap to watch.
       * @format uri
       */
      url: string;
      /**
       * Path patterns of URLs to track, such as `/blog/*`.
       * @maxItems 50
       */
      include?: Array<string>;
      /**
       * Path patterns of URLs to ignore, such as `/legal/*`.
       * @maxItems 50
       */
      exclude?: Array<string>;
      /**
       * Maximum number of URLs to track.
       * @default 5000
       * @minimum 1
       * @maximum 10000
       */
      max_urls?: number;
    }

    export interface MonitorsExtractTarget {
      /**
       * Use `extract` to watch structured data across selected pages.
       */
      type: 'extract';
      /**
       * Public HTTP(S) URL where page discovery starts, usually the site home page.
       * @format uri
       */
      url: string;
      /**
       * Plain-language description of the pages and facts to track and the changes to report.
       * @minLength 1
       * @maxLength 2000
       */
      instructions: string;
      /**
       * JSON Schema for the data to extract, up to 20,000 characters; it also guides which pages are tracked. Defaults to a `summary` string and a `key_points` list.
       */
      schema?: Record<string, unknown>;
      /**
       * Maximum number of pages to track.
       * @default 10
       * @minimum 1
       * @maximum 50
       */
      max_pages?: number;
      /**
       * Maximum link depth from `url`. `0` tracks only the starting page.
       * @minimum 0
       * @maximum 10
       */
      max_depth?: number;
      /**
       * Also discover pages on subdomains of the site.
       * @default false
       */
      follow_subdomains?: boolean;
    }

    export interface MonitorsSearchTarget {
      /**
       * Use `search` to watch the web for new results about a topic.
       */
      type: 'search';
      /**
       * Web search query to run on every check. Supports `site:`, `-site:`, and quoted phrases.
       * @minLength 1
       * @maxLength 500
       */
      query: string;
      /**
       * Plain-language description of the new results that matter. Defaults to `query`. Not allowed with `exact` detection.
       * @minLength 1
       * @maxLength 2000
       */
      instructions?: string;
    }

    export interface MonitorsExactChangeDetection {
      /**
       * Use `exact` to compare visible text, sitemap URLs, or search results.
       */
      type: 'exact';
    }

    export interface MonitorsSemanticChangeDetection {
      /**
       * Use `semantic` to report only changes that match the target's `instructions`.
       */
      type: 'semantic';
      /**
       * Minimum confidence a change needs to be reported. Higher values mean fewer, more certain alerts.
       * @default 0.75
       * @minimum 0
       * @maximum 1
       */
      confidence_threshold?: number;
    }

    export interface Schedule {
      /**
       * Use `interval` to run on a repeating schedule.
       */
      type: 'interval';
      /**
       * Number of `unit` periods between runs. The interval must be between 10 minutes and 1 year, so at least `10` with `minutes` and at most `365` with `days`.
       * @minimum 1
       * @maximum 525600
       */
      frequency: number;
      /**
       * Time unit for `frequency`.
       */
      unit: 'minutes' | 'hours' | 'days';
    }

    export interface Webhook {
      /**
       * Public HTTP(S) URL that receives events. Slack and GovSlack webhook URLs get formatted messages.
       * @format uri
       */
      url: string;
      /**
       * Events to send. Defaults to `change.detected`. Add `run.completed` to get a delivery after every completed run, including runs with no change.
       * @minItems 1
       * @maxItems 2
       */
      events?: Array<'change.detected' | 'run.completed'>;
      /**
       * Automatic retry settings. Pass `{}` for the default schedule.
       */
      retry?: WebhooksAPI.RetryConfig;
      /**
       * Signing secret for verifying deliveries, generated by Context.dev. Returned only to API keys with full access or the `monitors:write` permission.
       */
      secret?: string;
    }

    export interface LastError {
      /**
       * Machine-readable error code, such as `fetch_failed`.
       */
      code: string;
      /**
       * Human-readable explanation of the error.
       */
      message: string;
    }

    export interface WebhookFailure {
      /**
       * Number of failed delivery attempts in a row.
       * @minimum 1
       */
      consecutive_failures: number;
      /**
       * Outcome of the most recent failed delivery: `rejected` (non-2xx response), `failed` (no response), or `skipped_unsafe_url` (the URL isn't a safe public endpoint).
       */
      last_status: 'rejected' | 'failed' | 'skipped_unsafe_url';
      /**
       * Human-readable explanation of the most recent failure.
       */
      last_message: string;
      /**
       * When the most recent delivery failed.
       * @format date-time
       */
      last_failed_at: string;
    }

    export interface MonitorsPageBaseline {
      /**
       * Visible page text from the last capture.
       */
      text: string;
      /**
       * When the baseline was last captured or updated.
       * @format date-time
       */
      captured_at: string;
    }

    export interface MonitorsSitemapBaseline {
      /**
       * Normalized sitemap URLs from the last capture, sorted.
       */
      urls: Array<string>;
      /**
       * Number of URLs in the baseline.
       */
      url_count: number;
      /**
       * When the baseline was last captured or updated.
       * @format date-time
       */
      captured_at: string;
    }

    export interface MonitorsExtractBaseline {
      /**
       * Latest extracted data, matching the target's `schema`. Refreshed at most once a day; `null` before the first capture.
       */
      data: unknown;
      /**
       * Pages the monitor tracks for changes.
       */
      urls_analyzed: Array<string>;
      /**
       * When `data` was last extracted.
       * @format date-time
       */
      captured_at: string;
    }

    export interface MonitorsSearchBaseline {
      /**
       * Search results from the last capture.
       */
      results: Array<MonitorsSearchBaseline.Result>;
      /**
       * When the baseline was last captured or updated.
       * @format date-time
       */
      captured_at: string;
    }

    export namespace MonitorsSearchBaseline {
      export interface Result {
        /**
         * URL of the result.
         * @format uri
         */
        url: string;
        /**
         * Title of the result.
         */
        title: string;
        /**
         * Result snippet.
         */
        description: string;
        /**
         * When the result was published. `null` when unknown.
         * @format date-time
         */
        published_at: string | null;
      }
    }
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

export interface MonitorDeleteResponse {
  /**
   * ID of the deleted monitor.
   */
  id: string;
  /**
   * Whether the monitor was deleted.
   */
  deleted: boolean;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorDeleteResponse.KeyMetadata;
}

export namespace MonitorDeleteResponse {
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

export interface MonitorGetCreditUsageParams {
  /**
   * Return usage only for monitors that currently have this tag. Deleted monitors are excluded.
   */
  tag?: string;
  /**
   * Count only runs created at or after this time.
   * @format date-time
   */
  since?: string;
  /**
   * Count only runs created at or before this time.
   * @format date-time
   */
  until?: string;
}

export interface MonitorGetCreditUsageResponse {
  /**
   * Usage per monitor, highest first.
   */
  data: Array<MonitorGetCreditUsageResponse.Data>;
  /**
   * Total credits across the monitors in `data`.
   */
  total_credits: number;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorGetCreditUsageResponse.KeyMetadata;
}

export namespace MonitorGetCreditUsageResponse {
  export interface Data {
    /**
     * ID of the monitor.
     */
    monitor_id: string;
    /**
     * Name of the monitor, or its ID if the monitor was deleted.
     */
    name: string;
    /**
     * Credits charged to the monitor in the window.
     */
    credits: number;
    /**
     * Number of billed runs in the window.
     */
    runs: number;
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

export interface MonitorGetLimitsResponse {
  /**
   * Number of monitors your organization has.
   */
  monitors_used: number;
  /**
   * Maximum number of monitors your organization can have, from your plan or a custom limit.
   */
  monitors_limit: number;
  /**
   * Your plan tier. `free` is Free, `starter` is Developer, `pro` is Pro or Growth, and `scale` is Scale or Enterprise.
   */
  plan: 'free' | 'starter' | 'pro' | 'scale';
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorGetLimitsResponse.KeyMetadata;
}

export namespace MonitorGetLimitsResponse {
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

export interface MonitorListAccountChangesParams {
  /**
   * Return only changes from this monitor.
   */
  monitor_id?: string;
  /**
   * Filter by target type.
   */
  target_type?: 'page' | 'sitemap' | 'extract' | 'search';
  /**
   * Filter by change detection type.
   */
  change_detection_type?: 'exact' | 'semantic';
  /**
   * Return only changes that have this tag.
   */
  tag?: string;
  /**
   * Return only changes detected at or after this time.
   * @format date-time
   */
  since?: string;
  /**
   * Return only changes detected at or before this time.
   * @format date-time
   */
  until?: string;
  /**
   * Maximum number of changes to return per page. Defaults to 25.
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;
}

export interface MonitorListAccountChangesResponse {
  /**
   * Changes on this page.
   */
  data: Array<MonitorListAccountChangesResponse.Data>;
  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor: string | null;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorListAccountChangesResponse.KeyMetadata;
}

export namespace MonitorListAccountChangesResponse {
  export interface Data {
    /**
     * Unique ID of the change.
     */
    id: string;
    /**
     * Monitor category. Always `web`.
     */
    mode: 'web';
    /**
     * ID of the monitor that detected the change.
     */
    monitor_id: string;
    /**
     * ID of the run that detected the change.
     */
    run_id: string;
    /**
     * Type of target the monitor watches.
     */
    target_type: 'page' | 'sitemap' | 'extract' | 'search';
    /**
     * Change detection type the monitor uses.
     */
    change_detection_type: 'exact' | 'semantic';
    /**
     * Short headline for the change.
     */
    title: string;
    /**
     * Plain-language summary of what changed.
     */
    summary: string;
    /**
     * When the change was detected.
     * @format date-time
     */
    detected_at: string;
    /**
     * Monitored URL. For search targets, the first new result.
     * @format uri
     */
    url: string;
    /**
     * Tags the monitor had when the change was detected.
     * @maxItems 20
     */
    tags: Array<string>;
    /**
     * How important the change is. Set by `semantic` detection only.
     */
    importance?: 'low' | 'medium' | 'high';
    /**
     * Confidence that the change matters, from 0 to 1. Set by `semantic` detection only.
     * @minimum 0
     * @maximum 1
     */
    confidence?: number;
    /**
     * Text diff of the change, for page and extract targets. Extract diffs have one section per changed page.
     */
    diff?: string;
    /**
     * Excerpt of the page text before the change. Page targets only.
     */
    before_text_excerpt?: string;
    /**
     * Excerpt of the page text after the change. Page targets only.
     */
    after_text_excerpt?: string;
    /**
     * URLs added to the sitemap, up to 500. `added_url_count` has the full count.
     */
    added_urls?: Array<string>;
    /**
     * URLs removed from the sitemap, or pages no longer found for extract targets, up to 500. `removed_url_count` has the full count.
     */
    removed_urls?: Array<string>;
    /**
     * Total number of URLs added.
     * @minimum 0
     */
    added_url_count?: number;
    /**
     * Total number of URLs removed.
     * @minimum 0
     */
    removed_url_count?: number;
    /**
     * URLs where the change was found: the changed pages for page and extract targets, or the new results for search targets. Up to 500; `matched_url_count` has the full count.
     */
    matched_urls?: Array<string>;
    /**
     * Total number of matched URLs.
     * @minimum 0
     */
    matched_url_count?: number;
    /**
     * Before and after excerpts that support the change.
     */
    evidence?: Array<Data.Evidence>;
  }

  export namespace Data {
    export interface Evidence {
      /**
       * Content before the change. Empty for new search results.
       */
      before: string;
      /**
       * Content after the change.
       */
      after: string;
      /**
       * Page the evidence comes from. Omitted when the evidence covers the whole target.
       * @format uri
       */
      url?: string;
    }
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

export interface MonitorListAccountRunsParams {
  /**
   * Filter by run status.
   */
  status?: 'queued' | 'running' | 'completed' | 'failed' | 'skipped';
  /**
   * Maximum number of runs to return per page. Defaults to 25.
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;
}

export interface MonitorListAccountRunsResponse {
  /**
   * Runs on this page.
   */
  data: Array<MonitorListAccountRunsResponse.Data>;
  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor: string | null;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorListAccountRunsResponse.KeyMetadata;
}

export namespace MonitorListAccountRunsResponse {
  export interface Data {
    /**
     * Unique ID of the run.
     */
    id: string;
    /**
     * ID of the monitor this run belongs to.
     */
    monitor_id: string;
    /**
     * Run status. `skipped` runs never executed; `skip_reason` says why.
     */
    status: 'queued' | 'running' | 'completed' | 'failed' | 'skipped';
    /**
     * `baseline` runs capture a fresh baseline after creation or a target or detection change. `scheduled` runs, including on-demand ones, check for changes.
     */
    run_type: 'baseline' | 'scheduled';
    /**
     * Type of target the monitor watches.
     */
    target_type: 'page' | 'sitemap' | 'extract' | 'search';
    /**
     * Change detection type the monitor uses.
     */
    change_detection_type: 'exact' | 'semantic';
    /**
     * Whether the run detected a change.
     */
    change_detected: boolean;
    /**
     * `true` when this run captured the monitor's baseline instead of checking for changes.
     */
    baseline_created: boolean;
    /**
     * Credits charged for this run. `0` for skipped and failed runs.
     * @minimum 0
     */
    credits_charged: number;
    /**
     * When the run started. `null` until it starts.
     * @format date-time
     */
    started_at?: string | null;
    /**
     * When the run ended. `null` until it ends.
     * @format date-time
     */
    completed_at?: string | null;
    /**
     * ID of the change this run detected. `null` when it found none.
     */
    change_id?: string | null;
    /**
     * Why the run was skipped; `superseded` means a concurrent run took its place or the monitor was deleted. `null` unless `status` is `skipped`.
     */
    skip_reason?: 'insufficient_credits' | 'monitor_paused' | 'superseded' | null;
    error?: Data.Error | null;
    /**
     * Webhook deliveries for this run, one per subscribed event that fired. Omitted when no delivery was attempted.
     */
    webhook_deliveries?: Array<WebhookDelivery>;
    /**
     * IDs of the webhook deliveries sent for this run.
     */
    webhook_delivery_ids?: Array<string>;
    /**
     * Deprecated. Use `webhook_deliveries` for all attempts.
     * @deprecated
     */
    webhook_delivery?: WebhookDelivery;
  }

  export namespace Data {
    export interface Error {
      /**
       * Machine-readable error code, such as `fetch_failed`.
       */
      code: string;
      /**
       * Human-readable explanation of the error.
       */
      message: string;
    }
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

export interface MonitorListChangesParams {
  /**
   * Return only changes that have this tag.
   */
  tag?: string;
  /**
   * Return only changes detected at or after this time.
   * @format date-time
   */
  since?: string;
  /**
   * Return only changes detected at or before this time.
   * @format date-time
   */
  until?: string;
  /**
   * Maximum number of changes to return per page. Defaults to 25.
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;
}

export interface MonitorListChangesResponse {
  /**
   * Changes on this page.
   */
  data: Array<MonitorListChangesResponse.Data>;
  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor: string | null;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorListChangesResponse.KeyMetadata;
}

export namespace MonitorListChangesResponse {
  export interface Data {
    /**
     * Unique ID of the change.
     */
    id: string;
    /**
     * Monitor category. Always `web`.
     */
    mode: 'web';
    /**
     * ID of the monitor that detected the change.
     */
    monitor_id: string;
    /**
     * ID of the run that detected the change.
     */
    run_id: string;
    /**
     * Type of target the monitor watches.
     */
    target_type: 'page' | 'sitemap' | 'extract' | 'search';
    /**
     * Change detection type the monitor uses.
     */
    change_detection_type: 'exact' | 'semantic';
    /**
     * Short headline for the change.
     */
    title: string;
    /**
     * Plain-language summary of what changed.
     */
    summary: string;
    /**
     * When the change was detected.
     * @format date-time
     */
    detected_at: string;
    /**
     * Monitored URL. For search targets, the first new result.
     * @format uri
     */
    url: string;
    /**
     * Tags the monitor had when the change was detected.
     * @maxItems 20
     */
    tags: Array<string>;
    /**
     * How important the change is. Set by `semantic` detection only.
     */
    importance?: 'low' | 'medium' | 'high';
    /**
     * Confidence that the change matters, from 0 to 1. Set by `semantic` detection only.
     * @minimum 0
     * @maximum 1
     */
    confidence?: number;
    /**
     * Text diff of the change, for page and extract targets. Extract diffs have one section per changed page.
     */
    diff?: string;
    /**
     * Excerpt of the page text before the change. Page targets only.
     */
    before_text_excerpt?: string;
    /**
     * Excerpt of the page text after the change. Page targets only.
     */
    after_text_excerpt?: string;
    /**
     * URLs added to the sitemap, up to 500. `added_url_count` has the full count.
     */
    added_urls?: Array<string>;
    /**
     * URLs removed from the sitemap, or pages no longer found for extract targets, up to 500. `removed_url_count` has the full count.
     */
    removed_urls?: Array<string>;
    /**
     * Total number of URLs added.
     * @minimum 0
     */
    added_url_count?: number;
    /**
     * Total number of URLs removed.
     * @minimum 0
     */
    removed_url_count?: number;
    /**
     * URLs where the change was found: the changed pages for page and extract targets, or the new results for search targets. Up to 500; `matched_url_count` has the full count.
     */
    matched_urls?: Array<string>;
    /**
     * Total number of matched URLs.
     * @minimum 0
     */
    matched_url_count?: number;
    /**
     * Before and after excerpts that support the change.
     */
    evidence?: Array<Data.Evidence>;
  }

  export namespace Data {
    export interface Evidence {
      /**
       * Content before the change. Empty for new search results.
       */
      before: string;
      /**
       * Content after the change.
       */
      after: string;
      /**
       * Page the evidence comes from. Omitted when the evidence covers the whole target.
       * @format uri
       */
      url?: string;
    }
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

export interface MonitorListRunsParams {
  /**
   * Filter by run status.
   */
  status?: 'queued' | 'running' | 'completed' | 'failed' | 'skipped';
  /**
   * Maximum number of runs to return per page. Defaults to 25.
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;
}

export interface MonitorListRunsResponse {
  /**
   * Runs on this page.
   */
  data: Array<MonitorListRunsResponse.Data>;
  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;
  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor: string | null;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorListRunsResponse.KeyMetadata;
}

export namespace MonitorListRunsResponse {
  export interface Data {
    /**
     * Unique ID of the run.
     */
    id: string;
    /**
     * ID of the monitor this run belongs to.
     */
    monitor_id: string;
    /**
     * Run status. `skipped` runs never executed; `skip_reason` says why.
     */
    status: 'queued' | 'running' | 'completed' | 'failed' | 'skipped';
    /**
     * `baseline` runs capture a fresh baseline after creation or a target or detection change. `scheduled` runs, including on-demand ones, check for changes.
     */
    run_type: 'baseline' | 'scheduled';
    /**
     * Type of target the monitor watches.
     */
    target_type: 'page' | 'sitemap' | 'extract' | 'search';
    /**
     * Change detection type the monitor uses.
     */
    change_detection_type: 'exact' | 'semantic';
    /**
     * Whether the run detected a change.
     */
    change_detected: boolean;
    /**
     * `true` when this run captured the monitor's baseline instead of checking for changes.
     */
    baseline_created: boolean;
    /**
     * Credits charged for this run. `0` for skipped and failed runs.
     * @minimum 0
     */
    credits_charged: number;
    /**
     * When the run started. `null` until it starts.
     * @format date-time
     */
    started_at?: string | null;
    /**
     * When the run ended. `null` until it ends.
     * @format date-time
     */
    completed_at?: string | null;
    /**
     * ID of the change this run detected. `null` when it found none.
     */
    change_id?: string | null;
    /**
     * Why the run was skipped; `superseded` means a concurrent run took its place or the monitor was deleted. `null` unless `status` is `skipped`.
     */
    skip_reason?: 'insufficient_credits' | 'monitor_paused' | 'superseded' | null;
    error?: Data.Error | null;
    /**
     * Webhook deliveries for this run, one per subscribed event that fired. Omitted when no delivery was attempted.
     */
    webhook_deliveries?: Array<WebhookDelivery>;
    /**
     * IDs of the webhook deliveries sent for this run.
     */
    webhook_delivery_ids?: Array<string>;
    /**
     * Deprecated. Use `webhook_deliveries` for all attempts.
     * @deprecated
     */
    webhook_delivery?: WebhookDelivery;
  }

  export namespace Data {
    export interface Error {
      /**
       * Machine-readable error code, such as `fetch_failed`.
       */
      code: string;
      /**
       * Human-readable explanation of the error.
       */
      message: string;
    }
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

export interface MonitorRetrieveChangeResponse {
  /**
   * Unique ID of the change.
   */
  id: string;
  /**
   * Monitor category. Always `web`.
   */
  mode: 'web';
  /**
   * ID of the monitor that detected the change.
   */
  monitor_id: string;
  /**
   * ID of the run that detected the change.
   */
  run_id: string;
  /**
   * Type of target the monitor watches.
   */
  target_type: 'page' | 'sitemap' | 'extract' | 'search';
  /**
   * Change detection type the monitor uses.
   */
  change_detection_type: 'exact' | 'semantic';
  /**
   * Short headline for the change.
   */
  title: string;
  /**
   * Plain-language summary of what changed.
   */
  summary: string;
  /**
   * When the change was detected.
   * @format date-time
   */
  detected_at: string;
  /**
   * Monitored URL. For search targets, the first new result.
   * @format uri
   */
  url: string;
  /**
   * Tags the monitor had when the change was detected.
   * @maxItems 20
   */
  tags: Array<string>;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * How important the change is. Set by `semantic` detection only.
   */
  importance?: 'low' | 'medium' | 'high';
  /**
   * Confidence that the change matters, from 0 to 1. Set by `semantic` detection only.
   * @minimum 0
   * @maximum 1
   */
  confidence?: number;
  /**
   * Text diff of the change, for page and extract targets. Extract diffs have one section per changed page.
   */
  diff?: string;
  /**
   * Excerpt of the page text before the change. Page targets only.
   */
  before_text_excerpt?: string;
  /**
   * Excerpt of the page text after the change. Page targets only.
   */
  after_text_excerpt?: string;
  /**
   * URLs added to the sitemap, up to 500. `added_url_count` has the full count.
   */
  added_urls?: Array<string>;
  /**
   * URLs removed from the sitemap, or pages no longer found for extract targets, up to 500. `removed_url_count` has the full count.
   */
  removed_urls?: Array<string>;
  /**
   * Total number of URLs added.
   * @minimum 0
   */
  added_url_count?: number;
  /**
   * Total number of URLs removed.
   * @minimum 0
   */
  removed_url_count?: number;
  /**
   * URLs where the change was found: the changed pages for page and extract targets, or the new results for search targets. Up to 500; `matched_url_count` has the full count.
   */
  matched_urls?: Array<string>;
  /**
   * Total number of matched URLs.
   * @minimum 0
   */
  matched_url_count?: number;
  /**
   * Before and after excerpts that support the change.
   */
  evidence?: Array<MonitorRetrieveChangeResponse.Evidence>;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorRetrieveChangeResponse.KeyMetadata;
}

export namespace MonitorRetrieveChangeResponse {
  export interface Evidence {
    /**
     * Content before the change. Empty for new search results.
     */
    before: string;
    /**
     * Content after the change.
     */
    after: string;
    /**
     * Page the evidence comes from. Omitted when the evidence covers the whole target.
     * @format uri
     */
    url?: string;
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

export interface MonitorRetrieveRunParams {
  /**
   * ID of the monitor.
   */
  monitor_id: string;
}

export interface MonitorRetrieveRunResponse {
  /**
   * Unique ID of the run.
   */
  id: string;
  /**
   * ID of the monitor this run belongs to.
   */
  monitor_id: string;
  /**
   * Run status. `skipped` runs never executed; `skip_reason` says why.
   */
  status: 'queued' | 'running' | 'completed' | 'failed' | 'skipped';
  /**
   * `baseline` runs capture a fresh baseline after creation or a target or detection change. `scheduled` runs, including on-demand ones, check for changes.
   */
  run_type: 'baseline' | 'scheduled';
  /**
   * Type of target the monitor watches.
   */
  target_type: 'page' | 'sitemap' | 'extract' | 'search';
  /**
   * Change detection type the monitor uses.
   */
  change_detection_type: 'exact' | 'semantic';
  /**
   * Whether the run detected a change.
   */
  change_detected: boolean;
  /**
   * `true` when this run captured the monitor's baseline instead of checking for changes.
   */
  baseline_created: boolean;
  /**
   * Credits charged for this run. `0` for skipped and failed runs.
   * @minimum 0
   */
  credits_charged: number;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * When the run started. `null` until it starts.
   * @format date-time
   */
  started_at?: string | null;
  /**
   * When the run ended. `null` until it ends.
   * @format date-time
   */
  completed_at?: string | null;
  /**
   * ID of the change this run detected. `null` when it found none.
   */
  change_id?: string | null;
  /**
   * Why the run was skipped; `superseded` means a concurrent run took its place or the monitor was deleted. `null` unless `status` is `skipped`.
   */
  skip_reason?: 'insufficient_credits' | 'monitor_paused' | 'superseded' | null;
  error?: MonitorRetrieveRunResponse.Error | null;
  /**
   * Webhook deliveries for this run, one per subscribed event that fired. Omitted when no delivery was attempted.
   */
  webhook_deliveries?: Array<WebhookDelivery>;
  /**
   * IDs of the webhook deliveries sent for this run.
   */
  webhook_delivery_ids?: Array<string>;
  /**
   * Deprecated. Use `webhook_deliveries` for all attempts.
   * @deprecated
   */
  webhook_delivery?: WebhookDelivery;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorRetrieveRunResponse.KeyMetadata;
}

export namespace MonitorRetrieveRunResponse {
  export interface Error {
    /**
     * Machine-readable error code, such as `fetch_failed`.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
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

export interface MonitorRotateWebhookSecretResponse {
  /**
   * Unique ID of the monitor.
   */
  id: string;
  /**
   * Monitor category. Always `web`.
   */
  mode: 'web';
  /**
   * Display name of the monitor.
   */
  name: string;
  /**
   * What to watch: a page, a sitemap, data extracted from a site, or web search results.
   */
  target:
    | MonitorRotateWebhookSecretResponse.MonitorsPageTarget
    | MonitorRotateWebhookSecretResponse.MonitorsSitemapTarget
    | MonitorRotateWebhookSecretResponse.MonitorsExtractTarget
    | MonitorRotateWebhookSecretResponse.MonitorsSearchTarget;
  /**
   * How changes are judged. Defaults to `semantic` for extract and search targets and for page targets with `instructions`; otherwise `exact`. Sitemap targets support only `exact`, and extract targets only `semantic`.
   */
  change_detection:
    | MonitorRotateWebhookSecretResponse.MonitorsExactChangeDetection
    | MonitorRotateWebhookSecretResponse.MonitorsSemanticChangeDetection;
  /**
   * `active` monitors run on schedule. `failed` monitors keep running after a failed run and return to `active` on the next success. `paused` monitors don't run until you set `status` to `active`; Context.dev also pauses monitors after repeated failures or credit shortfalls.
   */
  status: 'active' | 'paused' | 'failed';
  /**
   * When the monitor was created.
   * @format date-time
   */
  created_at: string;
  /**
   * When the monitor was last updated.
   * @format date-time
   */
  updated_at: string;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * How often the monitor runs. Defaults to once a day.
   */
  schedule?: MonitorRotateWebhookSecretResponse.Schedule;
  /**
   * Webhook that receives monitor events. `null` when no webhook is configured.
   */
  webhook?: MonitorRotateWebhookSecretResponse.Webhook | null;
  /**
   * When the most recent run ended. `null` until the first run ends.
   * @format date-time
   */
  last_run_at?: string | null;
  /**
   * When the monitor last detected a change. `null` until it detects one.
   * @format date-time
   */
  last_change_at?: string | null;
  /**
   * When the next scheduled run is due. `null` while paused.
   * @format date-time
   */
  next_run_at?: string | null;
  /**
   * Error from the most recent failed run. `null` when the last run succeeded.
   */
  last_error?: MonitorRotateWebhookSecretResponse.LastError | null;
  /**
   * Details of failing webhook deliveries. `null` when deliveries succeed or no webhook is configured; cleared by the next successful delivery or a new webhook URL.
   */
  webhook_failure?: MonitorRotateWebhookSecretResponse.WebhookFailure | null;
  /**
   * What the next run compares against. Returned only by `GET /monitors/{monitor_id}`; `null` until the first capture finishes or after the target changes.
   */
  baseline?:
    | MonitorRotateWebhookSecretResponse.MonitorsPageBaseline
    | MonitorRotateWebhookSecretResponse.MonitorsSitemapBaseline
    | MonitorRotateWebhookSecretResponse.MonitorsExtractBaseline
    | MonitorRotateWebhookSecretResponse.MonitorsSearchBaseline
    | null;
  /**
   * Labels for grouping monitors. Filter monitors, changes, and credit usage by tag.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Access policy IDs applied to every run.
   */
  policies?: Array<string>;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorRotateWebhookSecretResponse.KeyMetadata;
}

export namespace MonitorRotateWebhookSecretResponse {
  export interface MonitorsPageTarget {
    /**
     * Use `page` to watch one web page.
     */
    type: 'page';
    /**
     * Public HTTP(S) URL of the page to watch.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the changes that matter. Requires `semantic` detection, which is selected when `change_detection` is omitted.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
    /**
     * Collapse whitespace before comparing text, so spacing-only edits are not reported.
     * @default true
     */
    normalize_whitespace?: boolean;
    /**
     * CSS selectors for the regions to watch. Omit or leave empty to watch the main content. Changing it resets the baseline.
     * @maxItems 50
     */
    include_selectors?: Array<string>;
    /**
     * CSS selectors for regions to ignore, applied after `include_selectors`. Changing it resets the baseline.
     * @maxItems 50
     */
    exclude_selectors?: Array<string>;
    /**
     * Browser actions to run in order after the page loads and before each capture. Requires a paid plan. Changing it resets the baseline.
     * @maxItems 5
     */
    actions?: Array<
      | MonitorsPageTarget.WebScrapeWaitAction
      | MonitorsPageTarget.WebScrapePerformAction
      | MonitorsPageTarget.WebScrapeScrollAction
    > | null;
  }

  export namespace MonitorsPageTarget {
    export interface WebScrapeWaitAction {
      /**
       * Use `wait` to pause for a fixed duration.
       */
      do: 'wait';
      /**
       * Time to pause in milliseconds before the next action.
       * @minimum 0
       * @maximum 30000
       */
      timeMs: number;
    }

    export interface WebScrapePerformAction {
      /**
       * Use `perform` for a plain-language browser instruction.
       */
      do: 'perform';
      /**
       * One browser instruction, such as clicking a button or entering text.
       * @minLength 1
       * @maxLength 500
       */
      action: string;
    }

    export interface WebScrapeScrollAction {
      /**
       * Use `scroll` to move through the page or a container.
       */
      do: 'scroll';
      /**
       * Direction to scroll.
       */
      direction?: 'up' | 'down' | 'left' | 'right';
      /**
       * Distance per scroll: pixels, one `viewport`, or `max` to reach the end.
       */
      amount?: number | 'viewport' | 'max';
      /**
       * Scroll the first container matching this CSS selector. Omit to scroll the page.
       * @minLength 1
       * @maxLength 2000
       */
      container?: string;
      /**
       * Maximum number of scroll steps. Stops early when the page stops changing.
       * @minimum 1
       * @maximum 50
       */
      maxScrolls?: number;
    }
  }

  export interface MonitorsSitemapTarget {
    /**
     * Use `sitemap` to watch a site for added or removed URLs.
     */
    type: 'sitemap';
    /**
     * Public HTTP(S) URL of the sitemap to watch.
     * @format uri
     */
    url: string;
    /**
     * Path patterns of URLs to track, such as `/blog/*`.
     * @maxItems 50
     */
    include?: Array<string>;
    /**
     * Path patterns of URLs to ignore, such as `/legal/*`.
     * @maxItems 50
     */
    exclude?: Array<string>;
    /**
     * Maximum number of URLs to track.
     * @default 5000
     * @minimum 1
     * @maximum 10000
     */
    max_urls?: number;
  }

  export interface MonitorsExtractTarget {
    /**
     * Use `extract` to watch structured data across selected pages.
     */
    type: 'extract';
    /**
     * Public HTTP(S) URL where page discovery starts, usually the site home page.
     * @format uri
     */
    url: string;
    /**
     * Plain-language description of the pages and facts to track and the changes to report.
     * @minLength 1
     * @maxLength 2000
     */
    instructions: string;
    /**
     * JSON Schema for the data to extract, up to 20,000 characters; it also guides which pages are tracked. Defaults to a `summary` string and a `key_points` list.
     */
    schema?: Record<string, unknown>;
    /**
     * Maximum number of pages to track.
     * @default 10
     * @minimum 1
     * @maximum 50
     */
    max_pages?: number;
    /**
     * Maximum link depth from `url`. `0` tracks only the starting page.
     * @minimum 0
     * @maximum 10
     */
    max_depth?: number;
    /**
     * Also discover pages on subdomains of the site.
     * @default false
     */
    follow_subdomains?: boolean;
  }

  export interface MonitorsSearchTarget {
    /**
     * Use `search` to watch the web for new results about a topic.
     */
    type: 'search';
    /**
     * Web search query to run on every check. Supports `site:`, `-site:`, and quoted phrases.
     * @minLength 1
     * @maxLength 500
     */
    query: string;
    /**
     * Plain-language description of the new results that matter. Defaults to `query`. Not allowed with `exact` detection.
     * @minLength 1
     * @maxLength 2000
     */
    instructions?: string;
  }

  export interface MonitorsExactChangeDetection {
    /**
     * Use `exact` to compare visible text, sitemap URLs, or search results.
     */
    type: 'exact';
  }

  export interface MonitorsSemanticChangeDetection {
    /**
     * Use `semantic` to report only changes that match the target's `instructions`.
     */
    type: 'semantic';
    /**
     * Minimum confidence a change needs to be reported. Higher values mean fewer, more certain alerts.
     * @default 0.75
     * @minimum 0
     * @maximum 1
     */
    confidence_threshold?: number;
  }

  export interface Schedule {
    /**
     * Use `interval` to run on a repeating schedule.
     */
    type: 'interval';
    /**
     * Number of `unit` periods between runs. The interval must be between 10 minutes and 1 year, so at least `10` with `minutes` and at most `365` with `days`.
     * @minimum 1
     * @maximum 525600
     */
    frequency: number;
    /**
     * Time unit for `frequency`.
     */
    unit: 'minutes' | 'hours' | 'days';
  }

  export interface Webhook {
    /**
     * Public HTTP(S) URL that receives events. Slack and GovSlack webhook URLs get formatted messages.
     * @format uri
     */
    url: string;
    /**
     * Events to send. Defaults to `change.detected`. Add `run.completed` to get a delivery after every completed run, including runs with no change.
     * @minItems 1
     * @maxItems 2
     */
    events?: Array<'change.detected' | 'run.completed'>;
    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: WebhooksAPI.RetryConfig;
    /**
     * Signing secret for verifying deliveries, generated by Context.dev. Returned only to API keys with full access or the `monitors:write` permission.
     */
    secret?: string;
  }

  export interface LastError {
    /**
     * Machine-readable error code, such as `fetch_failed`.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }

  export interface WebhookFailure {
    /**
     * Number of failed delivery attempts in a row.
     * @minimum 1
     */
    consecutive_failures: number;
    /**
     * Outcome of the most recent failed delivery: `rejected` (non-2xx response), `failed` (no response), or `skipped_unsafe_url` (the URL isn't a safe public endpoint).
     */
    last_status: 'rejected' | 'failed' | 'skipped_unsafe_url';
    /**
     * Human-readable explanation of the most recent failure.
     */
    last_message: string;
    /**
     * When the most recent delivery failed.
     * @format date-time
     */
    last_failed_at: string;
  }

  export interface MonitorsPageBaseline {
    /**
     * Visible page text from the last capture.
     */
    text: string;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSitemapBaseline {
    /**
     * Normalized sitemap URLs from the last capture, sorted.
     */
    urls: Array<string>;
    /**
     * Number of URLs in the baseline.
     */
    url_count: number;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsExtractBaseline {
    /**
     * Latest extracted data, matching the target's `schema`. Refreshed at most once a day; `null` before the first capture.
     */
    data: unknown;
    /**
     * Pages the monitor tracks for changes.
     */
    urls_analyzed: Array<string>;
    /**
     * When `data` was last extracted.
     * @format date-time
     */
    captured_at: string;
  }

  export interface MonitorsSearchBaseline {
    /**
     * Search results from the last capture.
     */
    results: Array<MonitorsSearchBaseline.Result>;
    /**
     * When the baseline was last captured or updated.
     * @format date-time
     */
    captured_at: string;
  }

  export namespace MonitorsSearchBaseline {
    export interface Result {
      /**
       * URL of the result.
       * @format uri
       */
      url: string;
      /**
       * Title of the result.
       */
      title: string;
      /**
       * Result snippet.
       */
      description: string;
      /**
       * When the result was published. `null` when unknown.
       * @format date-time
       */
      published_at: string | null;
    }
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

export interface MonitorRunResponse {
  /**
   * ID of the monitor.
   */
  monitor_id: string;
  /**
   * ID of the queued run. Poll it with `GET /monitors/{monitor_id}/runs/{run_id}`.
   */
  run_id: string;
  /**
   * Whether the run was queued.
   */
  queued: boolean;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: MonitorRunResponse.KeyMetadata;
}

export namespace MonitorRunResponse {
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
export declare namespace Monitors {
  export {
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
}
