// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource batch', () => {
  smokeCase(
    'batch.retrieve:single',
    { operation: 'retrieve', path: '/batch/{batch_id}' },
    'retrieve',
    async () => {
      const batch = await client.batch.retrieve('batch_9f2c8a');
    },
  );
  smokeCase(
    'batch.list:required',
    { operation: 'list', path: '/batch/list' },
    'list: only required params',
    async () => {
      const batch = await client.batch.list({
        limit: 25,
      });
    },
  );
  smokeCase(
    'batch.list:all',
    { operation: 'list', path: '/batch/list' },
    'list: required and optional params',
    async () => {
      const batch = await client.batch.list({
        status: 'pending',
        q: 'batch_1a2b',
        search_type: 'exact',
        tags: 'tags',
        limit: 25,
        cursor: 'cursor',
      });
    },
  );
  smokeCase('batch.delete:single', { operation: 'delete', path: '/batch/{batch_id}' }, 'delete', async () => {
    const batch = await client.batch.delete('batch_9f2c8a');
  });
  smokeCase(
    'batch.cancel:single',
    { operation: 'cancel', path: '/batch/{batch_id}/cancel' },
    'cancel',
    async () => {
      const batch = await client.batch.cancel('batch_9f2c8a');
    },
  );
  smokeCase(
    'batch.getResults:required',
    { operation: 'getResults', path: '/batch/{batch_id}/results' },
    'getResults: only required params',
    async () => {
      const batch = await client.batch.getResults('batch_9f2c8a', {
        limit: 25,
      });
    },
  );
  smokeCase(
    'batch.getResults:all',
    { operation: 'getResults', path: '/batch/{batch_id}/results' },
    'getResults: required and optional params',
    async () => {
      const batch = await client.batch.getResults('batch_9f2c8a', {
        limit: 25,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'batch.submit:required',
    { operation: 'submit', path: '/batch/submit' },
    'submit: only required params',
    async () => {
      const batch = await client.batch.submit({
        input: {
          mode: 'scrape',
          data: {
            urls: [
              { url: 'https://example.com/products/anvil', itemId: 'sku-1', meta: { category: 'tools' } },
              { url: 'https://example.com/products/hammer', itemId: 'sku-2' },
            ],
            formats: { markdown: true, html: true },
            sharedParams: { mainContentOnly: true },
          },
        },
      });
    },
  );
  smokeCase(
    'batch.submit:all',
    { operation: 'submit', path: '/batch/submit' },
    'submit: required and optional params',
    async () => {
      const batch = await client.batch.submit({
        'Idempotency-Key': 'idempotencyKey',
        input: {
          mode: 'scrape',
          data: {
            urls: [
              { url: 'https://example.com/products/anvil', itemId: 'sku-1', meta: { category: 'tools' } },
              { url: 'https://example.com/products/hammer', itemId: 'sku-2' },
            ],
            formats: { markdown: true, html: true },
            sharedParams: { mainContentOnly: true },
          },
        },
        webhook: {
          url: 'https://example.com',
          retry: { delays_seconds: [10, 60, 300, 1800, 7200, 21600, 57600] },
        },
        tags: ['x'],
        policies: [''],
      });
    },
  );
});
