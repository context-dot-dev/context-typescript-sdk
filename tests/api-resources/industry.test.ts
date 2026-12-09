// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource industry', () => {
  smokeCase(
    'industry.retrieveNaics:required',
    { operation: 'retrieveNaics', path: '/web/naics' },
    'retrieveNaics: only required params',
    async () => {
      const industry = await client.industry.retrieveNaics({
        input: 'input',
        minResults: 1,
        maxResults: 5,
        zdr: 'disabled',
      });
    },
  );
  smokeCase(
    'industry.retrieveNaics:all',
    { operation: 'retrieveNaics', path: '/web/naics' },
    'retrieveNaics: required and optional params',
    async () => {
      const industry = await client.industry.retrieveNaics({
        input: 'input',
        minResults: 1,
        maxResults: 5,
        timeoutOpts: {
          milliseconds: 1000,
          behavior: 'fail',
        },
        zdr: 'disabled',
        tags: ['tag'],
      });
    },
  );
  smokeCase(
    'industry.retrieveSic:required',
    { operation: 'retrieveSic', path: '/web/sic' },
    'retrieveSic: only required params',
    async () => {
      const industry = await client.industry.retrieveSic({
        input: 'input',
        type: 'original_sic',
        minResults: 1,
        maxResults: 5,
        zdr: 'disabled',
      });
    },
  );
  smokeCase(
    'industry.retrieveSic:all',
    { operation: 'retrieveSic', path: '/web/sic' },
    'retrieveSic: required and optional params',
    async () => {
      const industry = await client.industry.retrieveSic({
        input: 'input',
        type: 'original_sic',
        minResults: 1,
        maxResults: 5,
        timeoutOpts: {
          milliseconds: 1000,
          behavior: 'fail',
        },
        zdr: 'disabled',
        tags: ['tag'],
      });
    },
  );
});
