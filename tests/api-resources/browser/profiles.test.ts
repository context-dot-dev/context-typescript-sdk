// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource profiles', () => {
  smokeCase(
    'browser.profiles.list:required',
    { operation: 'list', path: '/org/browser/profiles' },
    'list: only required params',
    async () => {
      const profile = await client.browser.profiles.list({
        limit: 25,
      });
    },
  );
  smokeCase(
    'browser.profiles.list:all',
    { operation: 'list', path: '/org/browser/profiles' },
    'list: required and optional params',
    async () => {
      const profile = await client.browser.profiles.list({
        limit: 25,
        cursor: 'cursor',
      });
    },
  );
});
