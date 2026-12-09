// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';

export class Profiles extends APIResource {
  /**
   * List the browser profiles your organization saved through `POST /web/scrape`, newest first. Pass a profile `id` as `sharedParams.profile.profileId` to scrape as that signed-in user.
   *
   * @param {ProfileListParams} [query] - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<ProfileListResponse>} A page of browser profiles.
   *
   * @example
   * ```ts
   * const profile = await client.browser.profiles.list({
   *   limit: 25,
   * });
   * ```
   */
  list(
    query: ProfileListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ProfileListResponse> {
    return this._client.get('/org/browser/profiles', { query, ...options });
  }
}

export interface ProfileListParams {
  /**
   * Maximum number of profiles to return per page.
   * @default 25
   * @minimum 1
   * @maximum 100
   */
  limit?: number;
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   * @pattern ^prof_[a-f0-9]{32}$
   */
  cursor?: string;
}

export interface ProfileListResponse {
  /**
   * Browser profiles on this page, newest first.
   */
  data: Array<ProfileListResponse.Data>;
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
  key_metadata?: ProfileListResponse.KeyMetadata;
}

export namespace ProfileListResponse {
  export interface Data {
    /**
     * Unique ID of the browser profile. Pass it as `sharedParams.profile.profileId` on `POST /web/scrape`.
     */
    id: string;
    /**
     * Label set when the profile was created. `null` when none was set.
     */
    description: string | null;
    /**
     * When the browser profile was created.
     * @format date-time
     */
    created_at: string;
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
export declare namespace Profiles {
  export { type ProfileListResponse as ProfileListResponse, type ProfileListParams as ProfileListParams };
}
