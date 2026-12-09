// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource web', () => {
  smokeCase('web.answers:single', { operation: 'answers', path: '/web/answers' }, 'answers', async () => {
    const web = await client.web.answers({
      mode: 'fast',
      task: 'Find the pricing page URL and plan names for context.dev.',
      json_format: { pricing_page_url: '', plans: [{ name: '' }] },
    });
  });
  smokeCase(
    'web.extractCompetitors:required',
    { operation: 'extractCompetitors', path: '/web/competitors' },
    'extractCompetitors: only required params',
    async () => {
      const web = await client.web.extractCompetitors({
        domain: 'domain',
        numCompetitors: 5,
        zdr: 'disabled',
      });
    },
  );
  smokeCase(
    'web.extractCompetitors:all',
    { operation: 'extractCompetitors', path: '/web/competitors' },
    'extractCompetitors: required and optional params',
    async () => {
      const web = await client.web.extractCompetitors({
        domain: 'domain',
        numCompetitors: 5,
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
    'web.extractStyleguide:required',
    { operation: 'extractStyleguide', path: '/web/styleguide' },
    'extractStyleguide: only required params',
    async () => {
      const web = await client.web.extractStyleguide({
        maxAgeMs: 7776000000,
      });
    },
  );
  smokeCase(
    'web.extractStyleguide:all',
    { operation: 'extractStyleguide', path: '/web/styleguide' },
    'extractStyleguide: required and optional params',
    async () => {
      const web = await client.web.extractStyleguide({
        domain: 'domain',
        directUrl: 'https://example.com',
        maxAgeMs: 7776000000,
        colorScheme: 'light',
        timeoutOpts: {
          milliseconds: 1,
          behavior: 'fail',
        },
        zdr: 'enabled',
        tags: ['tag'],
        policies: ['policy'],
      });
    },
  );
  smokeCase(
    'web.mapUrls:required',
    { operation: 'mapUrls', path: '/web/urls' },
    'mapUrls: only required params',
    async () => {
      const web = await client.web.mapUrls({
        domain: 'stripe.com',
        includeSubdomains: false,
        maxLinks: 10000,
        zdr: 'disabled',
      });
    },
  );
  smokeCase(
    'web.mapUrls:all',
    { operation: 'mapUrls', path: '/web/urls' },
    'mapUrls: required and optional params',
    async () => {
      const web = await client.web.mapUrls({
        domain: 'stripe.com',
        includeSubdomains: false,
        maxLinks: 10000,
        sitemapUrl: 'https://example.com',
        urlRegex: '^https?://[^/]+/blog/',
        excludeUrlRegex: '/tag/|/author/',
        search: 'help center and troubleshooting articles',
        headers: {},
        customProxy: {
          host: '',
          port: 1,
          username: 'x',
          password: 'x',
        },
        timeoutOpts: {
          milliseconds: 1,
          behavior: 'fail',
        },
        zdr: 'disabled',
        tags: ['tag'],
        policies: ['policy'],
      });
    },
  );
  smokeCase('web.scrape:single', { operation: 'scrape', path: '/web/scrape' }, 'scrape', async () => {
    const web = await client.web.scrape({ url: 'https://example.com', formats: { markdown: true } });
  });
  smokeCase(
    'web.screenshot:required',
    { operation: 'screenshot', path: '/web/screenshot' },
    'screenshot: only required params',
    async () => {
      const web = await client.web.screenshot({
        waitForMs: 3000,
        viewport: { width: 1920, height: 1080 },
        handleCookiePopup: false,
        clearPopups: false,
        maxAgeMs: 86400000,
        zdr: 'disabled',
      });
    },
  );
  smokeCase(
    'web.screenshot:all',
    { operation: 'screenshot', path: '/web/screenshot' },
    'screenshot: required and optional params',
    async () => {
      const web = await client.web.screenshot({
        headers: {},
        domain: 'domain',
        directUrl: 'https://example.com',
        fullScreenshot: 'true',
        page: 'login',
        waitForMs: 3000,
        viewport: { width: 1920, height: 1080 },
        handleCookiePopup: false,
        clearPopups: false,
        colorScheme: 'light',
        scrollOffset: 1,
        maxAgeMs: 86400000,
        country: 'de',
        timeoutOpts: {
          milliseconds: 1,
          behavior: 'fail',
        },
        zdr: 'disabled',
        tags: ['tag'],
      });
    },
  );
  smokeCase('web.search:single', { operation: 'search', path: '/web/search' }, 'search', async () => {
    const web = await client.web.search({ query: 'Stripe API authentication', numResults: 10 });
  });
  smokeCase(
    'web.webCrawlMd:single',
    { operation: 'webCrawlMd', path: '/web/crawl' },
    'webCrawlMd',
    async () => {
      const web = await client.web.webCrawlMd({ url: 'https://example.com', maxPages: 10 });
    },
  );
});
