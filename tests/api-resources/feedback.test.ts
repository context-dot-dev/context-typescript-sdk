// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource feedback', () => {
  smokeCase('feedback.submit:single', { operation: 'submit', path: '/feedback' }, 'submit', async () => {
    const feedback = await client.feedback.submit({
      request_id: '3f1c2a6e-8b4d-4c1e-9f0a-2d7b5e6c8a91',
      category: 'bug',
      note: 'Markdown drops the plan comparison table; expected all 4 rows.',
      url: 'https://stripe.com/pricing',
    });
  });
});
