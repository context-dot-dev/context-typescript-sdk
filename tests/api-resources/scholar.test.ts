// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource scholar', () => {
  smokeCase('scholar.search:single', { operation: 'search', path: '/scholar/search' }, 'search', async () => {
    const scholar = await client.scholar.search({ query: 'CRISPR off-target effects in human cells' });
  });
});
