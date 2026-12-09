// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource utility', () => {
  smokeCase(
    'utility.prefetch:single',
    { operation: 'prefetch', path: '/utility/prefetch' },
    'prefetch',
    async () => {
      const utility = await client.utility.prefetch({ type: 'brand', identifier: { domain: 'stripe.com' } });
    },
  );
});
