// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import ContextDev from 'context.dev';

const client = new ContextDev({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource web', () => {
  // Mock server tests are disabled
  test.skip('answers: only required params', async () => {
    const responsePromise = client.web.answers({
      task: 'Find the pricing page URL and plan names for context.dev.',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('answers: required and optional params', async () => {
    const response = await client.web.answers({
      task: 'Find the pricing page URL and plan names for context.dev.',
      controls: { excludeSources: ['string'], sources: ['string'] },
      json_format: { pricing_page_url: 'bar', plans: 'bar' },
      mode: 'fast',
      policies: ['pol_3f9c2a7e5b8d4c1f9a6e0b2d7c4f8a1e'],
      tags: ['production', 'team-alpha'],
      timeoutOpts: { milliseconds: 1000, behavior: 'fail' },
      zdr: 'enabled',
    });
  });

  // Mock server tests are disabled
  test.skip('extractCompetitors: only required params', async () => {
    const responsePromise = client.web.extractCompetitors({ domain: 'xxx' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('extractCompetitors: required and optional params', async () => {
    const response = await client.web.extractCompetitors({
      domain: 'xxx',
      numCompetitors: 1,
      tags: ['production', 'team-alpha'],
      timeoutOpts: { milliseconds: 1000, behavior: 'fail' },
      zdr: 'enabled',
    });
  });

  // Mock server tests are disabled
  test.skip('extractStyleguide', async () => {
    const responsePromise = client.web.extractStyleguide();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('extractStyleguide: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.web.extractStyleguide(
        {
          colorScheme: 'light',
          directUrl: 'https://example.com',
          domain: 'xxx',
          maxAgeMs: 0,
          policies: ['string'],
          tags: ['production', 'team-alpha'],
          timeoutOpts: { milliseconds: 1, behavior: 'fail' },
          zdr: 'enabled',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ContextDev.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('mapUrls: only required params', async () => {
    const responsePromise = client.web.mapUrls({ domain: 'stripe.com' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('mapUrls: required and optional params', async () => {
    const response = await client.web.mapUrls({
      domain: 'stripe.com',
      customProxy: {
        host: 'host',
        port: 1,
        password: 'x',
        username: 'x',
      },
      excludeUrlRegex: '/tag/|/author/',
      headers: { foo: 'J!' },
      includeSubdomains: true,
      maxAgeMs: 0,
      maxLinks: 1,
      policies: ['string'],
      search: 'help center and troubleshooting articles',
      sitemapUrl: 'https://example.com',
      tags: ['production', 'team-alpha'],
      timeoutOpts: { milliseconds: 1, behavior: 'fail' },
      urlRegex: '^https?://[^/]+/blog/',
      zdr: 'enabled',
    });
  });

  // Mock server tests are disabled
  test.skip('scrape: only required params', async () => {
    const responsePromise = client.web.scrape({ url: 'https://example.com' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('scrape: required and optional params', async () => {
    const response = await client.web.scrape({
      url: 'https://example.com',
      allowPartialFormats: true,
      changesParams: {
        compareBy: ['content'],
        diff: true,
        streamId: 'x',
      },
      formats: {
        bytes: true,
        changes: true,
        highlights: true,
        html: true,
        images: true,
        json: true,
        markdown: true,
        network: true,
        parse: true,
        product: true,
        screenshot: true,
      },
      highlightsParams: { query: 'x', maxCharacters: 100 },
      imageParams: { dedupe: 'none', enrich: ['dimensions'] },
      jsonParams: {
        schema: {
          type: 'bar',
          properties: 'bar',
          required: 'bar',
          additionalProperties: 'bar',
        },
        instructions: 'instructions',
      },
      markdownParams: {
        includeImages: true,
        includeLinks: true,
        inlineImages: 'placeholder',
        sourcePreference: ['html-conversion'],
      },
      maxAgeMs: 0,
      networkParams: { urls: ['https://*/api/events/*/prices*'] },
      parseParams: {
        rules: {
          title: 'h1',
          links: {
            selector: 'a',
            output: '@href',
            type: 'list',
          },
        },
        type: 'custom',
      },
      policies: ['pol_3f9c2a7e5b8d4c1f9a6e0b2d7c4f8a1e'],
      productParams: { dedupeImages: true, useAIFallback: true },
      screenshotParams: { area: 'viewport', format: 'png' },
      sharedParams: {
        actions: [{ action: 'Click the product details tab', type: 'perform' }],
        country: 'US',
        customProxy: {
          host: 'host',
          port: 1,
          password: 'x',
          username: 'x',
        },
        dismissCookies: true,
        dismissPopups: true,
        excludeSelectors: ['P'],
        headers: { 'Accept-Language': 'en-US' },
        includeFrames: 'auto',
        includeSelectors: ['P'],
        mainContentOnly: true,
        parsers: {
          pdf: {
            endPage: 1,
            includeNumberedPages: true,
            ocr: 'off',
            startPage: 1,
          },
        },
        profile: { profileId: 'prof_210b9798eb53baa4e69d31c1071cf03d', type: 'existing' },
        settleAnimations: true,
        theme: 'light',
        viewport: { height: 240, width: 240 },
        waitFor: 500,
      },
      swarm: { id: 'market-research', once: true },
      tags: ['production', 'team-alpha'],
      timeoutOpts: { milliseconds: 1, behavior: 'fail' },
      zdr: 'enabled',
    });
  });

  // Mock server tests are disabled
  test.skip('screenshot', async () => {
    const responsePromise = client.web.screenshot();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('screenshot: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.web.screenshot(
        {
          clearPopups: true,
          colorScheme: 'light',
          country: 'de',
          directUrl: 'https://example.com',
          domain: 'xxx',
          fullScreenshot: 'true',
          handleCookiePopup: true,
          headers: { foo: 'J!' },
          maxAgeMs: 0,
          page: 'login',
          scrollOffset: 0,
          tags: ['production', 'team-alpha'],
          timeoutOpts: { milliseconds: 1, behavior: 'fail' },
          viewport: { height: 240, width: 240 },
          waitForMs: 0,
          zdr: 'enabled',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ContextDev.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('search: only required params', async () => {
    const responsePromise = client.web.search({ query: 'Stripe API authentication' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('search: required and optional params', async () => {
    const response = await client.web.search({
      query: 'Stripe API authentication',
      country: 'af',
      descriptionMaxCharacters: 0,
      excludeDomains: ['xxx'],
      freshness: 'last_24_hours',
      highlightsOptions: { enabled: true, maxCharacters: 100 },
      includeDomains: ['xxx'],
      languages: 'all',
      markdownOptions: {
        enabled: true,
        includeFrames: 'auto',
        includeImages: true,
        includeLinks: true,
        maxAgeMs: 0,
        pdf: {
          end: 1,
          shouldParse: true,
          start: 1,
        },
        shortenBase64Images: true,
        timeoutOpts: { milliseconds: 1, behavior: 'fail' },
        useMainContentOnly: true,
        waitForMs: 0,
      },
      numResults: 10,
      policies: ['pol_3f9c2a7e5b8d4c1f9a6e0b2d7c4f8a1e'],
      tags: ['production', 'team-alpha'],
      timeoutOpts: { milliseconds: 1000, behavior: 'fail' },
      zdr: 'enabled',
    });
  });

  // Mock server tests are disabled
  test.skip('webCrawlMd: only required params', async () => {
    const responsePromise = client.web.webCrawlMd({ url: 'https://example.com' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('webCrawlMd: required and optional params', async () => {
    const response = await client.web.webCrawlMd({
      url: 'https://example.com',
      country: 'de',
      customProxy: {
        host: 'host',
        port: 1,
        password: 'x',
        username: 'x',
      },
      excludeSelectors: ['x'],
      excludeUrlRegex: '/tag/|/author/',
      followSubdomains: true,
      includeFrames: 'auto',
      includeImages: true,
      includeLinks: true,
      includeSelectors: ['x'],
      maxAgeMs: 0,
      maxDepth: 0,
      maxPages: 10,
      pdf: {
        end: 1,
        ocr: true,
        shouldParse: true,
        start: 1,
      },
      policies: ['pol_3f9c2a7e5b8d4c1f9a6e0b2d7c4f8a1e'],
      settleAnimations: true,
      shortenBase64Images: true,
      sourcePreference: ['html-conversion'],
      stopAfterMs: 10000,
      tags: ['production', 'team-alpha'],
      timeoutOpts: { milliseconds: 1000, behavior: 'fail' },
      urlRegex: '^https?://[^/]+/blog/',
      useMainContentOnly: true,
      waitForMs: 0,
      zdr: 'enabled',
    });
  });
});
