// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource deliveries', () => {
  smokeCase(
    'webhooks.deliveries.retrieve:required',
    { operation: 'retrieve', path: '/webhooks/deliveries/{delivery_id}' },
    'retrieve: only required params',
    async () => {
      const delivery = await client.webhooks.deliveries.retrieve('deliveryId');
    },
  );
  smokeCase(
    'webhooks.deliveries.retrieve:all',
    { operation: 'retrieve', path: '/webhooks/deliveries/{delivery_id}' },
    'retrieve: required and optional params',
    async () => {
      const delivery = await client.webhooks.deliveries.retrieve('deliveryId', {
        tags: ['tag'],
      });
    },
  );
  smokeCase(
    'webhooks.deliveries.list:single',
    { operation: 'list', path: '/webhooks/deliveries' },
    'list',
    async () => {
      const delivery = await client.webhooks.deliveries.list({ type: 'batch', status: 'failed', limit: 25 });
    },
  );
  smokeCase(
    'webhooks.deliveries.listAttempts:required',
    { operation: 'listAttempts', path: '/webhooks/deliveries/{delivery_id}/attempts' },
    'listAttempts: only required params',
    async () => {
      const delivery = await client.webhooks.deliveries.listAttempts('deliveryId', {
        limit: 25,
      });
    },
  );
  smokeCase(
    'webhooks.deliveries.listAttempts:all',
    { operation: 'listAttempts', path: '/webhooks/deliveries/{delivery_id}/attempts' },
    'listAttempts: required and optional params',
    async () => {
      const delivery = await client.webhooks.deliveries.listAttempts('deliveryId', {
        tags: ['tag'],
        limit: 25,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'webhooks.deliveries.retry:required',
    { operation: 'retry', path: '/webhooks/deliveries/{delivery_id}/retry' },
    'retry: only required params',
    async () => {
      const delivery = await client.webhooks.deliveries.retry('deliveryId', {
        force: false,
      });
    },
  );
  smokeCase(
    'webhooks.deliveries.retry:all',
    { operation: 'retry', path: '/webhooks/deliveries/{delivery_id}/retry' },
    'retry: required and optional params',
    async () => {
      const delivery = await client.webhooks.deliveries.retry('deliveryId', {
        'Idempotency-Key': 'idempotencyKey',
        force: false,
        tags: ['x'],
      });
    },
  );
});
