// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { buildHeaders } from '../../internal/headers';
import { path as __scalarPath } from '../../internal/utils/path';
import type * as WebhooksAPI from './webhooks';

export class Deliveries extends APIResource {
  /**
   * Retrieve a webhook delivery's status, retry settings, and most recent attempt.
   *
   * @param {string} deliveryID - ID of the delivery.
   * @param {DeliveryRetrieveParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DeliveryRetrieveResponse>} The webhook delivery.
   *
   * @example
   * ```ts
   * const delivery = await client.webhooks.deliveries.retrieve('deliveryId');
   * ```
   */
  retrieve(
    deliveryID: string,
    query: DeliveryRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DeliveryRetrieveResponse> {
    return this._client.get(__scalarPath`/webhooks/deliveries/${deliveryID}`, { query, ...options });
  }

  /**
   * List webhook deliveries for your batches or monitors from the last 30 days, newest first. Filter by source, status, or creation time.
   *
   * @param {DeliveryListParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DeliveryListResponse>} A page of webhook deliveries.
   *
   * @example
   * ```ts
   * const delivery = await client.webhooks.deliveries.list({ type: 'batch', status: 'failed', limit: 25 });
   * ```
   */
  list(body: DeliveryListParams, options?: RequestOptions): APIPromise<DeliveryListResponse> {
    return this._client.post('/webhooks/deliveries', { body, ...options });
  }

  /**
   * List a webhook delivery's attempts, newest first.
   *
   * @param {string} deliveryID - ID of the delivery.
   * @param {DeliveryListAttemptsParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DeliveryListAttemptsResponse>} A page of delivery attempts.
   *
   * @example
   * ```ts
   * const delivery = await client.webhooks.deliveries.listAttempts('deliveryId', {
   *   limit: 25,
   * });
   * ```
   */
  listAttempts(
    deliveryID: string,
    query: DeliveryListAttemptsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DeliveryListAttemptsResponse> {
    return this._client.get(__scalarPath`/webhooks/deliveries/${deliveryID}/attempts`, { query, ...options });
  }

  /**
   * Resend a delivery's original payload to the source's current webhook URL, signed with its current secret. Available for 7 days after the event.
   *
   * @param {string} deliveryID - ID of the delivery.
   * @param {DeliveryRetryParams} [params] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<DeliveryRetryResponse>} Retry accepted.
   *
   * @example
   * ```ts
   * const delivery = await client.webhooks.deliveries.retry('deliveryId', {
   *   force: false,
   * });
   * ```
   */
  retry(
    deliveryID: string,
    params: DeliveryRetryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<DeliveryRetryResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params ?? {};
    return this._client.post(__scalarPath`/webhooks/deliveries/${deliveryID}/retry`, {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey !== undefined ? { 'Idempotency-Key': idempotencyKey } : {}) },
        options?.headers,
      ]),
    });
  }
}

export interface Attempt {
  /**
   * Attempt number, starting at 1.
   * @minimum 1
   */
  attempt: number;
  /**
   * What started the attempt: `initial` is the first send, `automatic` is a scheduled retry, and `manual` came from `POST /webhooks/deliveries/{delivery_id}/retry`.
   */
  trigger: 'initial' | 'automatic' | 'manual';
  /**
   * URL this attempt was sent to.
   * @format uri
   */
  url: string;
  /**
   * When the attempt started.
   * @format date-time
   */
  started_at: string;
  /**
   * When the attempt finished. `null` while in progress.
   * @format date-time
   */
  completed_at: string | null;
  /**
   * HTTP status your endpoint returned. `null` when no response was received.
   */
  http_status: number | null;
  /**
   * Why the attempt failed. `null` when it did not fail.
   */
  error: Attempt.Error | null;
}

export namespace Attempt {
  export interface Error {
    /**
     * Machine-readable error code.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }
}

export interface Delivery {
  /**
   * Unique ID of the delivery.
   */
  id: string;
  /**
   * Event that triggered the delivery.
   */
  event: 'batch.completed' | 'batch.failed' | 'batch.cancelled' | 'change.detected' | 'run.completed';
  /**
   * Event ID, sent as `X-Context-Id` and as `id` in the payload. It stays the same across retries, so use it to deduplicate.
   */
  event_id: string;
  /**
   * Batch or monitor run that produced the event.
   */
  source: Delivery.Batch | Delivery.Monitor;
  /**
   * URL the webhook is sent to.
   * @format uri
   */
  url: string;
  /**
   * Delivery state. `pending` is waiting for an attempt, `delivering` has an attempt in progress, `retrying` is waiting for an automatic retry, `delivered` was acknowledged with a 2xx, `failed` has no automatic retries left, and `cancelled` means the source or its webhook was removed.
   */
  status: 'pending' | 'delivering' | 'retrying' | 'delivered' | 'failed' | 'cancelled';
  /**
   * When the event was created.
   * @format date-time
   */
  created_at: string;
  /**
   * Last time you can retry the delivery manually, 7 days after the event.
   * @format date-time
   */
  retry_expires_at: string;
  /**
   * When the delivery last succeeded. `null` until it succeeds.
   * @format date-time
   */
  delivered_at: string | null;
  /**
   * When the next attempt is scheduled. `null` when none is scheduled.
   * @format date-time
   */
  next_attempt_at: string | null;
  /**
   * Most recent delivery error. `null` when there is none.
   */
  last_error: Delivery.LastError | null;
  /**
   * Automatic retry settings for this event.
   */
  retry: WebhooksAPI.RetryConfig;
  /**
   * Most recent attempt. `null` before the first attempt.
   */
  last_attempt: Attempt | null;
}

export namespace Delivery {
  export interface Batch {
    /**
     * The event came from a batch.
     */
    type: 'batch';
    /**
     * ID of the batch.
     */
    batch_id: string;
  }

  export interface Monitor {
    /**
     * The event came from a monitor run.
     */
    type: 'monitor';
    /**
     * ID of the monitor.
     */
    monitor_id: string;
    /**
     * ID of the monitor run.
     */
    run_id: string;
  }

  export interface LastError {
    /**
     * Machine-readable error code.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }
}

export interface DeliverySummary {
  /**
   * Unique ID of the delivery.
   */
  id: string;
  /**
   * Event that triggered the delivery.
   */
  event: 'batch.completed' | 'batch.failed' | 'batch.cancelled' | 'change.detected' | 'run.completed';
  /**
   * Batch or monitor run that produced the event.
   */
  source: DeliverySummary.Batch | DeliverySummary.Monitor;
  /**
   * URL the webhook is sent to.
   * @format uri
   */
  url: string;
  /**
   * Delivery state. `pending` is waiting for an attempt, `delivering` has an attempt in progress, `retrying` is waiting for an automatic retry, `delivered` was acknowledged with a 2xx, `failed` has no automatic retries left, and `cancelled` means the source or its webhook was removed.
   */
  status: 'pending' | 'delivering' | 'retrying' | 'delivered' | 'failed' | 'cancelled';
  /**
   * When the event was created.
   * @format date-time
   */
  created_at: string;
  /**
   * Last time you can retry the delivery manually, 7 days after the event.
   * @format date-time
   */
  retry_expires_at: string;
  /**
   * When the delivery last succeeded. `null` until it succeeds.
   * @format date-time
   */
  delivered_at: string | null;
  /**
   * When the next attempt is scheduled. `null` when none is scheduled.
   * @format date-time
   */
  next_attempt_at: string | null;
  /**
   * Most recent delivery error. `null` when there is none.
   */
  last_error: DeliverySummary.LastError | null;
}

export namespace DeliverySummary {
  export interface Batch {
    /**
     * The event came from a batch.
     */
    type: 'batch';
    /**
     * ID of the batch.
     */
    batch_id: string;
  }

  export interface Monitor {
    /**
     * The event came from a monitor run.
     */
    type: 'monitor';
    /**
     * ID of the monitor.
     */
    monitor_id: string;
    /**
     * ID of the monitor run.
     */
    run_id: string;
  }

  export interface LastError {
    /**
     * Machine-readable error code.
     */
    code: string;
    /**
     * Human-readable explanation of the error.
     */
    message: string;
  }
}

export interface DeliveryRetrieveParams {
  /**
   * Comma-separated labels for this request, such as `production,team-alpha`. Filter usage and request logs by them.
   * @maxItems 20
   */
  tags?: Array<string>;
}

export interface DeliveryRetrieveResponse extends Delivery {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: DeliveryRetrieveResponse.KeyMetadata;
}

export namespace DeliveryRetrieveResponse {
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

export type DeliveryListParams = DeliveryListParams.ByBatch | DeliveryListParams.ByMonitor;

export declare namespace DeliveryListParams {
  export interface ByBatch {
    /**
     * List batch webhook deliveries.
     */
    type: 'batch';
    /**
     * Filter by batch ID.
     * @minLength 1
     * @maxLength 200
     * @pattern ^[\w-]+$
     */
    batch_id?: string;
    /**
     * Filter by delivery status.
     */
    status?: 'pending' | 'delivering' | 'retrying' | 'delivered' | 'failed' | 'cancelled';
    /**
     * Only include deliveries created after this time.
     * @format date-time
     */
    created_after?: string;
    /**
     * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
     * @maxItems 20
     */
    tags?: Array<string>;
    /**
     * Maximum number of deliveries to return per page.
     * @default 25
     * @minimum 1
     * @maximum 100
     */
    limit?: number;
    /**
     * Cursor from the previous page's `next_cursor`. Omit for the first page.
     * @pattern ^whd_[a-f0-9]{32}$
     */
    cursor?: string;
  }

  export interface ByMonitor {
    /**
     * List monitor webhook deliveries.
     */
    type: 'monitor';
    /**
     * Filter by monitor ID.
     * @minLength 1
     * @maxLength 200
     * @pattern ^[\w-]+$
     */
    monitor_id?: string;
    /**
     * Filter by monitor run ID.
     * @minLength 1
     * @maxLength 200
     * @pattern ^[\w-]+$
     */
    run_id?: string;
    /**
     * Filter by delivery status.
     */
    status?: 'pending' | 'delivering' | 'retrying' | 'delivered' | 'failed' | 'cancelled';
    /**
     * Only include deliveries created after this time.
     * @format date-time
     */
    created_after?: string;
    /**
     * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
     * @maxItems 20
     */
    tags?: Array<string>;
    /**
     * Maximum number of deliveries to return per page.
     * @default 25
     * @minimum 1
     * @maximum 100
     */
    limit?: number;
    /**
     * Cursor from the previous page's `next_cursor`. Omit for the first page.
     * @pattern ^whd_[a-f0-9]{32}$
     */
    cursor?: string;
  }
}

export interface DeliveryListResponse {
  /**
   * Webhook deliveries on this page.
   */
  data: Array<DeliverySummary>;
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
  key_metadata?: DeliveryListResponse.KeyMetadata;
}

export namespace DeliveryListResponse {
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

export interface DeliveryListAttemptsParams {
  /**
   * Comma-separated labels for this request, such as `production,team-alpha`. Filter usage and request logs by them.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Maximum number of attempts to return per page.
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   * @pattern ^wha_[a-f0-9]{32}$
   */
  cursor?: string;
}

export interface DeliveryListAttemptsResponse {
  /**
   * Delivery attempts on this page.
   */
  data: Array<Attempt>;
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
  key_metadata?: DeliveryListAttemptsResponse.KeyMetadata;
}

export namespace DeliveryListAttemptsResponse {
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

export interface DeliveryRetryParams {
  /**
   * Header param: Unique key for this retry. Repeating the request with the same key does not send the payload again.
   * @maxLength 200
   */
  'Idempotency-Key'?: string;
  /**
   * Body param: Resend even if the delivery already succeeded.
   * @default false
   */
  force?: boolean;
  /**
   * Body param: Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
   * @maxItems 20
   */
  tags?: Array<string>;
}

export interface DeliveryRetryResponse {
  /**
   * Unique ID of the delivery.
   */
  id: string;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: DeliveryRetryResponse.KeyMetadata;
}

export namespace DeliveryRetryResponse {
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
export declare namespace Deliveries {
  export {
    type Attempt as Attempt,
    type Delivery as Delivery,
    type DeliverySummary as DeliverySummary,
    type DeliveryRetrieveResponse as DeliveryRetrieveResponse,
    type DeliveryListResponse as DeliveryListResponse,
    type DeliveryListAttemptsResponse as DeliveryListAttemptsResponse,
    type DeliveryRetryResponse as DeliveryRetryResponse,
    type DeliveryRetrieveParams as DeliveryRetrieveParams,
    type DeliveryListParams as DeliveryListParams,
    type DeliveryListAttemptsParams as DeliveryListAttemptsParams,
    type DeliveryRetryParams as DeliveryRetryParams,
  };
}
