// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource parse', () => {
  smokeCase(
    'parse.handle:required',
    { operation: 'handle', path: '/parse' },
    'handle: only required params',
    async () => {
      const parse = await client.parse.handle(new File(['string'], 'string'), {
        includeLinks: true,
        includeImages: false,
        shortenBase64Images: true,
        useMainContentOnly: false,
        ocr: false,
        forceOcr: false,
        describeFigures: false,
        includeNumberedPages: false,
        zdr: 'disabled',
      });
    },
  );
  smokeCase(
    'parse.handle:all',
    { operation: 'handle', path: '/parse' },
    'handle: required and optional params',
    async () => {
      const parse = await client.parse.handle(new File(['string'], 'string'), {
        extension: 'warc',
        includeLinks: true,
        includeImages: false,
        shortenBase64Images: true,
        useMainContentOnly: false,
        ocr: false,
        forceOcr: false,
        describeFigures: false,
        includeNumberedPages: false,
        pdf: {
          start: 1,
          end: 1,
        },
        client: 'client',
        zdr: 'disabled',
        tags: ['tag'],
      });
    },
  );
});
