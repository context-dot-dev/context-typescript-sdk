// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';

export class Utility extends APIResource {
  /**
   * Start fetching a domain's brand or styleguide data in the background so a later lookup returns faster. Accepts a domain or a work email.
   *
   * @param {UtilityPrefetchParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<UtilityPrefetchResponse>} Prefetch queued.
   *
   * @example
   * ```ts
   * const utility = await client.utility.prefetch({ type: 'brand', identifier: { domain: 'stripe.com' } });
   * ```
   */
  prefetch(body: UtilityPrefetchParams, options?: RequestOptions): APIPromise<UtilityPrefetchResponse> {
    return this._client.post('/utility/prefetch', { body, ...options });
  }
}

export interface UtilityPrefetchParams {
  /**
   * Data to prefetch.
   */
  type: 'brand' | 'styleguide';
  /**
   * Domain or work email to prefetch. Provide exactly one.
   */
  identifier:
    | UtilityPrefetchParams.UtilityPrefetchDomainIdentifier
    | UtilityPrefetchParams.UtilityPrefetchEmailIdentifier;
  /**
   * Request deadline. The request fails with 408 when it passes.
   */
  timeoutOpts?: UtilityPrefetchParams.TimeoutOpts;
  /**
   * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
   * @maxItems 20
   */
  tags?: Array<string>;
  /**
   * Access policy IDs to apply; each URL must pass all of them. Requires access policies enabled for your organization; otherwise returns `ACCESS_POLICIES_NOT_ENABLED`.
   */
  policies?: Array<string>;
}

export namespace UtilityPrefetchParams {
  export interface UtilityPrefetchDomainIdentifier {
    /**
     * Domain to prefetch, such as `stripe.com`.
     * @minLength 3
     */
    domain: string;
  }

  export interface UtilityPrefetchEmailIdentifier {
    /**
     * Work email whose domain to prefetch. Free email providers such as `gmail.com` and disposable addresses are rejected with 422.
     * @format email
     * @minLength 1
     */
    email: string;
  }

  export interface TimeoutOpts {
    /**
     * Deadline in milliseconds.
     * @minimum 1000
     * @maximum 300000
     */
    milliseconds: number;
    /**
     * Only `fail` is supported: the request returns 408 at the deadline.
     * @default fail
     */
    behavior?: 'fail';
  }
}

export interface UtilityPrefetchResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Always `ok` on success.
   */
  status?: string;
  /**
   * Human-readable confirmation.
   */
  message?: string;
  /**
   * Data type that was queued, from the request.
   */
  type?: 'brand' | 'styleguide';
  /**
   * Domain queued for prefetching.
   */
  domain?: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: UtilityPrefetchResponse.KeyMetadata;
}

export namespace UtilityPrefetchResponse {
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
export declare namespace Utility {
  export {
    type UtilityPrefetchResponse as UtilityPrefetchResponse,
    type UtilityPrefetchParams as UtilityPrefetchParams,
  };
}
