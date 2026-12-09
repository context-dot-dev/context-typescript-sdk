// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';

export class Feedback extends APIResource {
  /**
   * Report a bug, docs mismatch, or wrong result to the Context.dev team. Send `request_id`, `url`, or both. Any API key can submit, and a repeat report for the same `request_id` returns the original feedback.
   *
   * @param {FeedbackSubmitParams} body - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<FeedbackSubmitResponse>} Feedback for this `request_id` was already recorded. Returns the original `feedback_id`.
   *
   * @example
   * ```ts
   * const feedback = await client.feedback.submit({
   *   request_id: '3f1c2a6e-8b4d-4c1e-9f0a-2d7b5e6c8a91',
   *   category: 'bug',
   *   note: 'Markdown drops the plan comparison table; expected all 4 rows.',
   *   url: 'https://stripe.com/pricing',
   * });
   * ```
   */
  submit(body: FeedbackSubmitParams, options?: RequestOptions): APIPromise<FeedbackSubmitResponse> {
    return this._client.post('/feedback', { body, ...options });
  }
}

export interface FeedbackSubmitParams {
  /**
   * Kind of issue. Use `quality_degradation` for wrong or incomplete results and `bad_brand` for wrong or outdated brand data, such as a logo or colors.
   */
  category:
    | 'bug'
    | 'docs_mismatch'
    | 'friction'
    | 'feature_gap'
    | 'quality_degradation'
    | 'bad_brand'
    | 'other';
  /**
   * What went wrong and what you expected instead. Leave out API keys and personal data.
   * @minLength 1
   * @maxLength 4000
   */
  note: string;
  /**
   * ID of the API call the feedback is about, from its `request_id` or `X-Request-Id` header. Send this, `url`, or both.
   * @format uuid
   */
  request_id?: string;
  /**
   * URL the feedback is about, such as one page of a crawl or a docs page. Send this, `request_id`, or both.
   * @format uri
   * @maxLength 2048
   */
  url?: string;
  /**
   * Labels for this request. Filter usage and request logs by them in the dashboard or with `GET /org/logs`.
   * @maxItems 20
   */
  tags?: Array<string>;
}

export interface FeedbackSubmitResponse {
  /**
   * Unique ID of the feedback.
   */
  feedback_id: string;
  /**
   * `true` when feedback for this `request_id` was already recorded. `feedback_id` is then the original ID.
   */
  already_submitted: boolean;
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: FeedbackSubmitResponse.KeyMetadata;
}

export namespace FeedbackSubmitResponse {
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
export declare namespace Feedback {
  export {
    type FeedbackSubmitResponse as FeedbackSubmitResponse,
    type FeedbackSubmitParams as FeedbackSubmitParams,
  };
}
