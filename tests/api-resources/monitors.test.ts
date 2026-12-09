// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource monitors', () => {
  smokeCase('monitors.create:single', { operation: 'create', path: '/monitors' }, 'create', async () => {
    const monitor = await client.monitors.create({
      mode: 'web',
      name: 'Acme pricing page',
      target: { type: 'page', url: 'https://acme.com/pricing' },
      change_detection: { type: 'exact' },
      schedule: { type: 'interval', frequency: 6, unit: 'hours' },
      webhook: { url: 'https://example.com/webhook' },
    });
  });
  smokeCase(
    'monitors.retrieve:single',
    { operation: 'retrieve', path: '/monitors/{monitor_id}' },
    'retrieve',
    async () => {
      const monitor = await client.monitors.retrieve('mon_123');
    },
  );
  smokeCase(
    'monitors.update:single',
    { operation: 'update', path: '/monitors/{monitor_id}' },
    'update',
    async () => {
      const monitor = await client.monitors.update('mon_123', {
        name: 'Acme pricing monitor',
        status: 'active',
        schedule: { type: 'interval', frequency: 1, unit: 'hours' },
        webhook: { url: 'https://example.com/webhook' },
      });
    },
  );
  smokeCase(
    'monitors.list:required',
    { operation: 'list', path: '/monitors' },
    'list: only required params',
    async () => {
      const monitor = await client.monitors.list();
    },
  );
  smokeCase(
    'monitors.list:all',
    { operation: 'list', path: '/monitors' },
    'list: required and optional params',
    async () => {
      const monitor = await client.monitors.list({
        q: 'pricing',
        search_by: ['name'],
        search_type: 'exact',
        status: 'active',
        target_type: 'page',
        change_detection_type: 'exact',
        tags: ['tag'],
        limit: 1,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'monitors.delete:single',
    { operation: 'delete', path: '/monitors/{monitor_id}' },
    'delete',
    async () => {
      const monitor = await client.monitors.delete('mon_123');
    },
  );
  smokeCase(
    'monitors.getCreditUsage:required',
    { operation: 'getCreditUsage', path: '/monitors/credit-usage' },
    'getCreditUsage: only required params',
    async () => {
      const monitor = await client.monitors.getCreditUsage();
    },
  );
  smokeCase(
    'monitors.getCreditUsage:all',
    { operation: 'getCreditUsage', path: '/monitors/credit-usage' },
    'getCreditUsage: required and optional params',
    async () => {
      const monitor = await client.monitors.getCreditUsage({
        tag: 'pricing',
        since: '2026-06-01T00:00:00Z',
        until: '2026-06-28T00:00:00Z',
      });
    },
  );
  smokeCase(
    'monitors.getLimits:single',
    { operation: 'getLimits', path: '/monitors/limits' },
    'getLimits',
    async () => {
      const monitor = await client.monitors.getLimits();
    },
  );
  smokeCase(
    'monitors.listAccountChanges:required',
    { operation: 'listAccountChanges', path: '/monitors/changes' },
    'listAccountChanges: only required params',
    async () => {
      const monitor = await client.monitors.listAccountChanges();
    },
  );
  smokeCase(
    'monitors.listAccountChanges:all',
    { operation: 'listAccountChanges', path: '/monitors/changes' },
    'listAccountChanges: required and optional params',
    async () => {
      const monitor = await client.monitors.listAccountChanges({
        monitor_id: 'mon_123',
        target_type: 'page',
        change_detection_type: 'exact',
        tag: 'pricing',
        since: '2026-06-01T00:00:00Z',
        until: '2026-06-28T00:00:00Z',
        limit: 1,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'monitors.listAccountRuns:required',
    { operation: 'listAccountRuns', path: '/monitors/runs' },
    'listAccountRuns: only required params',
    async () => {
      const monitor = await client.monitors.listAccountRuns();
    },
  );
  smokeCase(
    'monitors.listAccountRuns:all',
    { operation: 'listAccountRuns', path: '/monitors/runs' },
    'listAccountRuns: required and optional params',
    async () => {
      const monitor = await client.monitors.listAccountRuns({
        status: 'queued',
        limit: 1,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'monitors.listChanges:required',
    { operation: 'listChanges', path: '/monitors/{monitor_id}/changes' },
    'listChanges: only required params',
    async () => {
      const monitor = await client.monitors.listChanges('mon_123');
    },
  );
  smokeCase(
    'monitors.listChanges:all',
    { operation: 'listChanges', path: '/monitors/{monitor_id}/changes' },
    'listChanges: required and optional params',
    async () => {
      const monitor = await client.monitors.listChanges('mon_123', {
        tag: 'pricing',
        since: '2026-06-01T00:00:00Z',
        until: '2026-06-28T00:00:00Z',
        limit: 1,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'monitors.listRuns:required',
    { operation: 'listRuns', path: '/monitors/{monitor_id}/runs' },
    'listRuns: only required params',
    async () => {
      const monitor = await client.monitors.listRuns('mon_123');
    },
  );
  smokeCase(
    'monitors.listRuns:all',
    { operation: 'listRuns', path: '/monitors/{monitor_id}/runs' },
    'listRuns: required and optional params',
    async () => {
      const monitor = await client.monitors.listRuns('mon_123', {
        status: 'queued',
        limit: 1,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'monitors.retrieveChange:single',
    { operation: 'retrieveChange', path: '/monitors/changes/{change_id}' },
    'retrieveChange',
    async () => {
      const monitor = await client.monitors.retrieveChange('chg_123');
    },
  );
  smokeCase(
    'monitors.retrieveRun:single',
    { operation: 'retrieveRun', path: '/monitors/{monitor_id}/runs/{run_id}' },
    'retrieveRun',
    async () => {
      const monitor = await client.monitors.retrieveRun('run_123', {
        monitor_id: 'mon_123',
      });
    },
  );
  smokeCase(
    'monitors.rotateWebhookSecret:single',
    { operation: 'rotateWebhookSecret', path: '/monitors/{monitor_id}/webhook/rotate-secret' },
    'rotateWebhookSecret',
    async () => {
      const monitor = await client.monitors.rotateWebhookSecret('mon_123');
    },
  );
  smokeCase(
    'monitors.run:single',
    { operation: 'run', path: '/monitors/{monitor_id}/run' },
    'run',
    async () => {
      const monitor = await client.monitors.run('mon_123');
    },
  );
});
