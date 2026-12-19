// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Turn websites into structured data, competitor lists, and font files.
 */
export class Industry extends APIResource {
  /**
   * Turn a company's domain or name into NAICS industry codes, with a confidence
   * level for each.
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
   * Turn a company's domain or name into SIC industry codes, with a confidence level
   * for each. Choose the original 1987 codes or the latest SEC list.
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

export interface IndustryRetrieveNaicsResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * NAICS codes for the company.
   */
  codes?: Array<IndustryRetrieveNaicsResponse.Code>;

  /**
   * Domain of the company.
   */
  domain?: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: IndustryRetrieveNaicsResponse.KeyMetadata;

  /**
   * `true` when time ran out, so only the results that finished are included.
   */
  partial?: boolean;

  /**
   * Always `ok` on success.
   */
  status?: string;

  /**
   * Always `naics`.
   */
  type?: string;
}

export namespace IndustryRetrieveNaicsResponse {
  export interface Code {
    /**
     * NAICS code.
     */
    code: string;

    /**
     * How well this code fits the company.
     */
    confidence: 'high' | 'medium' | 'low';

    /**
     * Title of the NAICS code.
     */
    name: string;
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

export interface IndustryRetrieveSicResponse {
  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * SIC list used for this result.
   */
  classification?: 'original_sic' | 'latest_sec';

  /**
   * SIC codes for the company.
   */
  codes?: Array<IndustryRetrieveSicResponse.Code>;

  /**
   * Domain of the company.
   */
  domain?: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: IndustryRetrieveSicResponse.KeyMetadata;

  /**
   * `true` when time ran out, so only the results that finished are included.
   */
  partial?: boolean;

  /**
   * Always `ok` on success.
   */
  status?: string;

  /**
   * Always `sic`.
   */
  type?: string;
}

export namespace IndustryRetrieveSicResponse {
  export interface Code {
    /**
     * Four-digit SIC code.
     */
    code: string;

    /**
     * How well this code fits the company.
     */
    confidence: 'high' | 'medium' | 'low';

    /**
     * Title of the SIC code.
     */
    name: string;

    /**
     * Two-digit major group, from the first two digits of the code. Only with
     * `original_sic`.
     */
    majorGroup?: string;

    /**
     * Name of the major group. Only with `original_sic`.
     */
    majorGroupName?: string;

    /**
     * SEC office that reviews filings under this code. Only with `latest_sec`.
     */
    office?: string;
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

export interface IndustryRetrieveNaicsParams {
  /**
   * Domain or name of the company to classify.
   */
  input: string;

  /**
   * Maximum number of codes to return, from 1 to 10. Defaults to 5.
   */
  maxResults?: number;

  /**
   * Minimum number of codes to return. Defaults to 1.
   */
  minResults?: number;

  /**
   * Comma-separated labels, such as `production,team-alpha`. Filter usage and logs
   * by them.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: IndustryRetrieveNaicsParams.TimeoutOpts;

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace IndustryRetrieveNaicsParams {
  /**
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
  }
}

export interface IndustryRetrieveSicParams {
  /**
   * Domain or name of the company to classify.
   */
  input: string;

  /**
   * Maximum number of codes to return, from 1 to 10. Defaults to 5.
   */
  maxResults?: number;

  /**
   * Minimum number of codes to return. Defaults to 1.
   */
  minResults?: number;

  /**
   * Comma-separated labels, such as `production,team-alpha`. Filter usage and logs
   * by them.
   */
  tags?: Array<string>;

  /**
   * How long to wait, and what to return when time runs out.
   */
  timeoutOpts?: IndustryRetrieveSicParams.TimeoutOpts;

  /**
   * SIC list to use: `original_sic` (1987) or `latest_sec` (the current SEC list).
   */
  type?: 'original_sic' | 'latest_sec';

  /**
   * `enabled` turns on zero data retention. Returns 403 `ZDR_NOT_ENABLED` unless
   * your organization has ZDR.
   */
  zdr?: 'enabled' | 'disabled';
}

export namespace IndustryRetrieveSicParams {
  /**
   * How long to wait, and what to return when time runs out.
   */
  export interface TimeoutOpts {
    /**
     * Time limit in milliseconds.
     */
    milliseconds: number;

    /**
     * `fail` returns 408 at the deadline. `return-partial` returns whatever finished
     * in time.
     */
    behavior?: 'fail' | 'return-partial';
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
