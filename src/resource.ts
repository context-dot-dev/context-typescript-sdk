// File generated from our OpenAPI spec by Scalar. See README.md for details.

import type { ContextDev } from './client';

export abstract class APIResource {
  protected _client: ContextDev;

  constructor(client: ContextDev) {
    this._client = client;
  }
}
