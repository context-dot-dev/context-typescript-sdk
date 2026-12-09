// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource logs', () => {
  smokeCase(
    'logs.retrieve:single',
    { operation: 'retrieve', path: '/org/logs/{request_id}' },
    'retrieve',
    async () => {
      const log = await client.logs.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'logs.list:required',
    { operation: 'list', path: '/org/logs' },
    'list: only required params',
    async () => {
      const log = await client.logs.list({
        errors_only: false,
        page: 1,
        limit: 50,
      });
    },
  );
  smokeCase(
    'logs.list:all',
    { operation: 'list', path: '/org/logs' },
    'list: required and optional params',
    async () => {
      const log = await client.logs.list({
        from: '2026-09-10T00:00:00Z',
        to: '2026-09-11T00:00:00Z',
        path: '/brand/retrieve',
        key_id: 'keyId',
        status_code: 500,
        error_code: 'WEBSITE_ACCESS_ERROR',
        errors_only: false,
        tags: 'nightly-import,team-alpha',
        search: 'acme.com',
        page: 1,
        limit: 50,
      });
    },
  );
});
