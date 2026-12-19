// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Warm up brand data before you need it, so lookups return faster.
 */
export class Utility extends APIResource {
  /**
   * Warm up a brand before you need it. Send a domain or work email, and the next
   * lookup returns faster.
   *
   * @example
   * ```ts
   * const response = await client.utility.prefetch({
   *   identifier: { domain: 'stripe.com' },
   *   type: 'brand',
   * });
   * ```
   */
  prefetch(body: UtilityPrefetchParams, options?: RequestOptions): APIPromise<UtilityPrefetchResponse> {
    return this._client.post('/utility/prefetch', { body, ...options });
  }
}

export interface UtilityPrefetchResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Domain queued for prefetching.
   */
  domain?: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: UtilityPrefetchResponse.KeyMetadata;

  /**
   * Human-readable confirmation.
   */
  message?: string;

  /**
   * Always `ok` on success.
   */
  status?: string;

  /**
   * Data type that was queued, from the request.
   */
  type?: 'brand' | 'styleguide';
}

export namespace UtilityPrefetchResponse {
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

export interface UtilityPrefetchParams {
  /**
   * Domain or work email to prefetch. Provide exactly one.
   */
  identifier:
    | UtilityPrefetchParams.UtilityPrefetchDomainIdentifier
    | UtilityPrefetchParams.UtilityPrefetchEmailIdentifier;

  /**
   * What to prefetch. `brand` covers everything `POST /brand` returns; `styleguide`
   * covers only the styleguide.
   */
  type: 'brand' | 'styleguide';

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
   * Time limit for the request. It fails with 408 when time runs out.
   */
  timeoutOpts?: UtilityPrefetchParams.TimeoutOpts;
}

export namespace UtilityPrefetchParams {
  /**
   * Prefetch by domain.
   */
  export interface UtilityPrefetchDomainIdentifier {
    /**
     * Domain to prefetch, such as `stripe.com`.
     */
    domain: string;
  }

  /**
   * Prefetch by work email. Context.dev uses the email's domain.
   */
  export interface UtilityPrefetchEmailIdentifier {
    /**
     * Work email whose domain to prefetch. Free and disposable email providers
     * return 422.
     */
    email: string;
  }

  /**
   * Time limit for the request. It fails with 408 when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * Only `fail` is supported: the request returns 408 at the deadline.
     */
    behavior?: 'fail';
  }
}

export declare namespace Utility {
  export {
    type UtilityPrefetchResponse as UtilityPrefetchResponse,
    type UtilityPrefetchParams as UtilityPrefetchParams,
  };
}
