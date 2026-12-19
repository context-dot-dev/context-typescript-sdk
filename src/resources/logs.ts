// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * See what your organization sent, what came back, and what it cost.
 */
export class Logs extends APIResource {
  /**
   * Open any request to see what you sent, what came back, how long it took, and
   * what it cost.
   *
   * New requests take a few seconds to appear. If you get a 404 `NOT_FOUND` right
   * after a request, retry shortly.
   */
  retrieve(requestID: string, options?: RequestOptions): APIPromise<LogRetrieveResponse> {
    return this._client.get(path`/org/logs/${requestID}`, options);
  }

  /**
   * See your organization's API requests in one searchable feed, newest first.
   * Filter by endpoint, key, status, error, tag, or text. Includes batches and
   * monitor runs.
   */
  list(query: LogListParams | null | undefined = {}, options?: RequestOptions): APIPromise<LogListResponse> {
    return this._client.get('/org/logs', { query, ...options });
  }
}

export interface LogRetrieveResponse {
  data: LogRetrieveResponse.Data;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: LogRetrieveResponse.KeyMetadata;
}

export namespace LogRetrieveResponse {
  export interface Data {
    /**
     * Credits charged for this request.
     */
    credits_used: number;

    /**
     * The response's `error_code`. `null` on success.
     */
    error_code: string | null;

    /**
     * Input retained from the request.
     */
    input: Data.Input;

    /**
     * ID of the API key that made the request. Can be `null` for `MONITOR` and `BATCH`
     * entries.
     */
    key_id: string | null;

    /**
     * Server-side processing time, in milliseconds.
     */
    latency_ms: number;

    /**
     * HTTP method, or `MONITOR` for a monitor run and `BATCH` for a batch settlement.
     */
    method: string;

    /**
     * Endpoint path that was called.
     */
    path: string;

    /**
     * ID of the logged request.
     */
    request_id: string;

    /**
     * HTTP status code of the response.
     */
    status_code: number;

    /**
     * Tags sent with the request.
     */
    tags: Array<string>;

    /**
     * When the request completed.
     */
    timestamp: string;

    /**
     * The request's `User-Agent` header.
     */
    user_agent: string | null;

    /**
     * Whether the request used zero data retention (ZDR).
     */
    zdr: boolean;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;

    /**
     * Retained JSON response with credentials redacted. `null` when unavailable, such
     * as under ZDR.
     */
    response?: unknown;
  }

  export namespace Data {
    /**
     * Input retained from the request.
     */
    export interface Input {
      /**
       * Query parameters of the request.
       */
      query: { [key: string]: unknown };

      /**
       * Request body with credentials and uploaded content redacted.
       */
      body?: unknown;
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

export interface LogListResponse {
  /**
   * Log entries on this page, newest first.
   */
  data: Array<LogListResponse.Data>;

  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;

  /**
   * Maximum number of log entries to return per page.
   */
  limit: number;

  /**
   * Current page number.
   */
  page: number;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: LogListResponse.KeyMetadata;
}

export namespace LogListResponse {
  export interface Data {
    /**
     * Credits charged for this request.
     */
    credits_used: number;

    /**
     * The response's `error_code`. `null` on success.
     */
    error_code: string | null;

    /**
     * ID of the API key that made the request. Can be `null` for `MONITOR` and `BATCH`
     * entries.
     */
    key_id: string | null;

    /**
     * Server-side processing time, in milliseconds.
     */
    latency_ms: number;

    /**
     * HTTP method, or `MONITOR` for a monitor run and `BATCH` for a batch settlement.
     */
    method: string;

    /**
     * Endpoint path that was called.
     */
    path: string;

    /**
     * ID of the logged request.
     */
    request_id: string;

    /**
     * HTTP status code of the response.
     */
    status_code: number;

    /**
     * Tags sent with the request.
     */
    tags: Array<string>;

    /**
     * When the request completed.
     */
    timestamp: string;

    /**
     * Whether the request used zero data retention (ZDR).
     */
    zdr: boolean;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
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

export interface LogListParams {
  /**
   * Filter by the `error_code` returned in the response.
   */
  error_code?: string;

  /**
   * Return only requests that failed with a 4xx or 5xx status.
   */
  errors_only?: boolean;

  /**
   * Return requests at or after this time. Defaults to 24 hours before `to`.
   */
  from?: string;

  /**
   * Filter by the ID of the API key that made the request.
   */
  key_id?: string;

  /**
   * Maximum number of log entries to return per page.
   */
  limit?: number;

  /**
   * Page number, starting at 1.
   */
  page?: number;

  /**
   * Filter by endpoint path, with or without the `/v1` prefix.
   */
  path?: string;

  /**
   * Text to find in the request query or body, such as a domain. Not case-sensitive.
   */
  search?: string;

  /**
   * Filter by exact HTTP status code.
   */
  status_code?: number;

  /**
   * Comma-separated tags. Returns requests that have any of them. Up to 20.
   */
  tags?: string;

  /**
   * Return requests at or before this time. Defaults to now.
   */
  to?: string;
}

export declare namespace Logs {
  export {
    type LogRetrieveResponse as LogRetrieveResponse,
    type LogListResponse as LogListResponse,
    type LogListParams as LogListParams,
  };
}
