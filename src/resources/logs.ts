// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';
import { path as __scalarPath } from '../internal/utils/path';

export class Logs extends APIResource {
  /**
   * Retrieve a request's metadata, retained input, and response. A request that just finished can return 404 `NOT_FOUND` for a few seconds, so retry shortly.
   *
   * @param {string} requestID - ID of the request, from its response's `request_id` or `X-Request-Id` header.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<LogRetrieveResponse>} The log entry.
   *
   * @example
   * ```ts
   * const log = await client.logs.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
   * ```
   */
  retrieve(requestID: string, options?: RequestOptions): APIPromise<LogRetrieveResponse> {
    return this._client.get(__scalarPath`/org/logs/${requestID}`, options);
  }

  /**
   * List your organization's API requests, newest first. Filter by time, endpoint, API key, status, error code, tags, or text. Includes batch settlements and monitor runs.
   *
   * @param {LogListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<LogListResponse>} A page of log entries.
   *
   * @example
   * ```ts
   * const log = await client.logs.list({
   *   errors_only: false,
   *   page: 1,
   *   limit: 50,
   * });
   * ```
   */
  list(query: LogListParams | null | undefined = {}, options?: RequestOptions): APIPromise<LogListResponse> {
    return this._client.get('/org/logs', { query, ...options });
  }
}

export interface LogRetrieveResponse {
  data: LogRetrieveResponse.Data;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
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
     * ID of the logged request.
     */
    request_id: string;
    /**
     * When the request completed.
     * @format date-time
     */
    timestamp: string;
    /**
     * HTTP method, or `MONITOR` for a monitor run and `BATCH` for a batch settlement.
     */
    method: string;
    /**
     * Endpoint path that was called.
     */
    path: string;
    /**
     * HTTP status code of the response.
     */
    status_code: number;
    /**
     * The response's `error_code`. `null` on success.
     */
    error_code: string | null;
    /**
     * Server-side processing time, in milliseconds.
     */
    latency_ms: number;
    /**
     * Credits charged for this request.
     */
    credits_used: number;
    /**
     * ID of the API key that made the request. Can be `null` for `MONITOR` and `BATCH` entries.
     */
    key_id: string | null;
    /**
     * Whether the request used zero data retention (ZDR).
     */
    zdr: boolean;
    /**
     * Tags sent with the request.
     */
    tags: Array<string>;
    /**
     * Input retained from the request.
     */
    input: Data.Input;
    /**
     * The request's `User-Agent` header.
     */
    user_agent: string | null;
    /**
     * Retained JSON response with credentials redacted. `null` when unavailable, such as under ZDR.
     */
    response?: unknown;
  }

  export namespace Data {
    export interface Input {
      /**
       * Query parameters of the request.
       */
      query: Record<string, unknown>;
      /**
       * Request body with credentials and uploaded content redacted.
       */
      body?: unknown;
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

export interface LogListParams {
  /**
   * Return requests at or after this time. Defaults to 24 hours before `to`.
   * @format date-time
   */
  from?: string;
  /**
   * Return requests at or before this time. Defaults to now.
   * @format date-time
   */
  to?: string;
  /**
   * Filter by endpoint path, with or without the `/v1` prefix.
   * @minLength 1
   * @maxLength 200
   * @pattern ^\/
   */
  path?: string;
  /**
   * Filter by the ID of the API key that made the request.
   * @minLength 1
   * @maxLength 200
   */
  key_id?: string;
  /**
   * Filter by exact HTTP status code.
   * @minimum 100
   * @maximum 599
   */
  status_code?: number;
  /**
   * Filter by the `error_code` returned in the response.
   * @pattern ^[A-Z][A-Z0-9_]{1,63}$
   */
  error_code?: string;
  /**
   * Return only requests that failed with a 4xx or 5xx status.
   * @default false
   */
  errors_only?: boolean;
  /**
   * Comma-separated tags. Returns log entries that have any of them. Up to 20 tags of 1 to 50 characters each.
   */
  tags?: string;
  /**
   * Case-insensitive text to find in the request query or body, such as a domain.
   * @minLength 1
   * @maxLength 200
   */
  search?: string;
  /**
   * Page number, starting at 1.
   * @default 1
   * @minimum 1
   * @maximum 1000
   */
  page?: number;
  /**
   * Maximum number of log entries to return per page.
   * @default 50
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
}

export interface LogListResponse {
  /**
   * Log entries on this page, newest first.
   */
  data: Array<LogListResponse.Data>;
  /**
   * Current page number.
   */
  page: number;
  /**
   * Maximum number of log entries to return per page.
   */
  limit: number;
  /**
   * Whether more results are available after this page.
   */
  has_more: boolean;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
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
     * ID of the logged request.
     */
    request_id: string;
    /**
     * When the request completed.
     * @format date-time
     */
    timestamp: string;
    /**
     * HTTP method, or `MONITOR` for a monitor run and `BATCH` for a batch settlement.
     */
    method: string;
    /**
     * Endpoint path that was called.
     */
    path: string;
    /**
     * HTTP status code of the response.
     */
    status_code: number;
    /**
     * The response's `error_code`. `null` on success.
     */
    error_code: string | null;
    /**
     * Server-side processing time, in milliseconds.
     */
    latency_ms: number;
    /**
     * Credits charged for this request.
     */
    credits_used: number;
    /**
     * ID of the API key that made the request. Can be `null` for `MONITOR` and `BATCH` entries.
     */
    key_id: string | null;
    /**
     * Whether the request used zero data retention (ZDR).
     */
    zdr: boolean;
    /**
     * Tags sent with the request.
     */
    tags: Array<string>;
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
export declare namespace Logs {
  export {
    type LogRetrieveResponse as LogRetrieveResponse,
    type LogListResponse as LogListResponse,
    type LogListParams as LogListParams,
  };
}
