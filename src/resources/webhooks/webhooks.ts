// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import * as DeliveriesAPI from './deliveries';
import {
  Deliveries,
  type Attempt,
  type Delivery,
  type DeliverySummary,
  type DeliveryRetrieveResponse,
  type DeliveryListResponse,
  type DeliveryListAttemptsResponse,
  type DeliveryRetryResponse,
  type DeliveryRetrieveParams,
  type DeliveryListParams,
  type DeliveryListAttemptsParams,
  type DeliveryRetryParams,
} from './deliveries';

export class Webhooks extends APIResource {
  deliveries: DeliveriesAPI.Deliveries = new DeliveriesAPI.Deliveries(this._client);
}

/**
 * Automatic retry settings. Pass `{}` for the default schedule.
 */
export interface RetryConfig {
  /**
   * Delay before each automatic retry, in seconds, totaling at most 72 hours. Pass `[]` to disable automatic retries.
   * @maxItems 10
   */
  delays_seconds?: Array<number>;
}
Webhooks.Deliveries = Deliveries;

export declare namespace Webhooks {
  export { type RetryConfig as RetryConfig };

  export {
    Deliveries as Deliveries,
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
