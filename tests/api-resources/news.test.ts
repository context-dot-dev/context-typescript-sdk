// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource news', () => {
  smokeCase('news.search:single', { operation: 'search', path: '/news/search' }, 'search', async () => {
    const news = await client.news.search({
      searchBy: { type: 'entity', entity: { type: 'domain', domain: 'stripe.com' } },
    });
  });
});
