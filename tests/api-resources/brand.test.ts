// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource brand', () => {
  smokeCase(
    'brand.retrieve:single',
    { operation: 'retrieve', path: '/brand/retrieve' },
    'retrieve',
    async () => {
      const brand = await client.brand.retrieve({ type: 'by_domain', domain: 'stripe.com' });
    },
  );
  smokeCase(
    'brand.search:required',
    { operation: 'search', path: '/brand/search' },
    'search: only required params',
    async () => {
      const brand = await client.brand.search({
        query: 'query',
        autocomplete: true,
        queryBy: ['name', 'domain'],
        typoTolerance: 0,
      });
    },
  );
  smokeCase(
    'brand.search:all',
    { operation: 'search', path: '/brand/search' },
    'search: required and optional params',
    async () => {
      const brand = await client.brand.search({
        query: 'query',
        country: 'US',
        language: 'afrikaans',
        autocomplete: true,
        queryBy: ['name', 'domain'],
        typoTolerance: 0,
        tags: ['tag'],
      });
    },
  );
});
