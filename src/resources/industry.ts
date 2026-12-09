// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../resource';
import { APIPromise } from '../api-promise';
import type { RequestOptions } from '../internal/request-options';

export class Industry extends APIResource {
  /**
   * Classify a company into NAICS industry codes.
   *
   * @param {IndustryRetrieveNaicsParams} query - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<IndustryRetrieveNaicsResponse>} Successful response
   *
   * @example
   * ```ts
   * const industry = await client.industry.retrieveNaics({
   *   input: 'input',
   *   minResults: 1,
   *   maxResults: 5,
   *   zdr: 'disabled',
   * });
   * ```
   *
   * @deprecated
   */
  retrieveNaics(
    query: IndustryRetrieveNaicsParams,
    options?: RequestOptions,
  ): APIPromise<IndustryRetrieveNaicsResponse> {
    return this._client.get('/web/naics', { query, ...options });
  }

  /**
   * Classify a company into SIC industry codes.
   *
   * @param {IndustryRetrieveSicParams} query - The parameters to send with the request.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<IndustryRetrieveSicResponse>} Successful response
   *
   * @example
   * ```ts
   * const industry = await client.industry.retrieveSic({
   *   input: 'input',
   *   type: 'original_sic',
   *   minResults: 1,
   *   maxResults: 5,
   *   zdr: 'disabled',
   * });
   * ```
   *
   * @deprecated
   */
  retrieveSic(
    query: IndustryRetrieveSicParams,
    options?: RequestOptions,
  ): APIPromise<IndustryRetrieveSicResponse> {
    return this._client.get('/web/sic', { query, ...options });
  }
}

export interface IndustryRetrieveNaicsParams {
  /**
   * Brand domain or title to retrieve NAICS code for. If a valid domain is provided, it will be used for classification, otherwise, we will search for the brand using the provided title.
   * @minLength 4
   */
  input: string;
  /**
   * Minimum number of NAICS codes to return. Must be at least 1. Defaults to 1.
   * @minimum 1
   * @maximum 10
   */
  minResults?: number;
  /**
   * Maximum number of NAICS codes to return. Must be between 1 and 10. Defaults to 5.
   * @minimum 1
   * @maximum 10
   */
  maxResults?: number;
  /**
   * Request deadline and what to return when it passes.
   */
  timeoutOpts?: IndustryRetrieveNaicsParams.TimeoutOpts;
  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless your organization has ZDR.
   * @default disabled
   */
  zdr?: 'enabled' | 'disabled';
  /**
   * Comma-separated labels for this request, such as `production,team-alpha`. Filter usage and request logs by them.
   * @maxItems 20
   */
  tags?: Array<string>;
}

export namespace IndustryRetrieveNaicsParams {
  export interface TimeoutOpts {
    /**
     * Deadline in milliseconds.
     * @minimum 1000
     * @maximum 300000
     */
    milliseconds: number;
    /**
     * `fail` returns 408 at the deadline. `return-partial` returns the results collected so far and marks the response as partial.
     * @default fail
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface IndustryRetrieveNaicsResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * True when the timeout ended processing and this response contains only usable results completed so far. Unfinished results are omitted.
   */
  partial?: boolean;
  /**
   * Always `ok` on success.
   */
  status?: string;
  /**
   * Domain found for the brand
   */
  domain?: string;
  /**
   * Industry classification type, for naics api it will be `naics`
   */
  type?: string;
  /**
   * Array of NAICS codes and titles.
   */
  codes?: Array<IndustryRetrieveNaicsResponse.Code>;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: IndustryRetrieveNaicsResponse.KeyMetadata;
}

export namespace IndustryRetrieveNaicsResponse {
  export interface Code {
    /**
     * NAICS code
     */
    code: string;
    /**
     * NAICS title
     */
    name: string;
    /**
     * Confidence level for how well this NAICS code matches the company description
     */
    confidence: 'high' | 'medium' | 'low';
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

export interface IndustryRetrieveSicParams {
  /**
   * Brand domain or title to retrieve SIC code for. If a valid domain is provided, it will be used for classification, otherwise, we will search for the brand using the provided title.
   * @minLength 4
   */
  input: string;
  /**
   * SIC dataset: `original_sic` (1987) or `latest_sec` (current SEC list).
   * @default original_sic
   */
  type?: 'original_sic' | 'latest_sec';
  /**
   * Minimum number of SIC codes to return. Must be at least 1. Defaults to 1.
   * @minimum 1
   * @maximum 10
   */
  minResults?: number;
  /**
   * Maximum number of SIC codes to return. Must be between 1 and 10. Defaults to 5.
   * @minimum 1
   * @maximum 10
   */
  maxResults?: number;
  /**
   * Request deadline and what to return when it passes.
   */
  timeoutOpts?: IndustryRetrieveSicParams.TimeoutOpts;
  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless your organization has ZDR.
   * @default disabled
   */
  zdr?: 'enabled' | 'disabled';
  /**
   * Comma-separated labels for this request, such as `production,team-alpha`. Filter usage and request logs by them.
   * @maxItems 20
   */
  tags?: Array<string>;
}

export namespace IndustryRetrieveSicParams {
  export interface TimeoutOpts {
    /**
     * Deadline in milliseconds.
     * @minimum 1000
     * @maximum 300000
     */
    milliseconds: number;
    /**
     * `fail` returns 408 at the deadline. `return-partial` returns the results collected so far and marks the response as partial.
     * @default fail
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface IndustryRetrieveSicResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting support.
   * @format uuid
   */
  request_id: string;
  /**
   * True when the timeout ended processing and this response contains only usable results completed so far. Unfinished results are omitted.
   */
  partial?: boolean;
  /**
   * Always `ok` on success.
   */
  status?: string;
  /**
   * Domain found for the brand
   */
  domain?: string;
  /**
   * Industry classification type, for sic api it will be `sic`
   */
  type?: string;
  /**
   * Echoes back which SIC dataset was used to classify the brand.
   */
  classification?: 'original_sic' | 'latest_sec';
  /**
   * Array of SIC codes with confidence scores. Extra fields depend on the requested classification: `original_sic` results include `majorGroup` and `majorGroupName`; `latest_sec` results include `office`.
   */
  codes?: Array<IndustryRetrieveSicResponse.Code>;
  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: IndustryRetrieveSicResponse.KeyMetadata;
}

export namespace IndustryRetrieveSicResponse {
  export interface Code {
    /**
     * SIC code (4-digit).
     */
    code: string;
    /**
     * SIC industry title.
     */
    name: string;
    /**
     * Confidence level for how well this SIC code matches the company description.
     */
    confidence: 'high' | 'medium' | 'low';
    /**
     * 2-digit major group identifier (the leading two digits of the code). Only present when `classification` is `original_sic`.
     */
    majorGroup?: string;
    /**
     * Description of the 2-digit major group. Only present when `classification` is `original_sic`.
     */
    majorGroupName?: string;
    /**
     * SEC review office responsible for filings under this code. Only present when `classification` is `latest_sec`.
     */
    office?: string;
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
export declare namespace Industry {
  export {
    type IndustryRetrieveNaicsResponse as IndustryRetrieveNaicsResponse,
    type IndustryRetrieveSicResponse as IndustryRetrieveSicResponse,
    type IndustryRetrieveNaicsParams as IndustryRetrieveNaicsParams,
    type IndustryRetrieveSicParams as IndustryRetrieveSicParams,
  };
}
