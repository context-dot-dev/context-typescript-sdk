// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import ContextDev from 'context.dev';

const client = new ContextDev({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('top level methods', () => {
  // Mock server tests are disabled
  test.skip('search: only required params', async () => {
    const responsePromise = client.search({ query: 'attention is all you need' });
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
    const response = await client.search({
      query: 'attention is all you need',
      cursor: 'x',
      index: {
        id: 'web',
        date: { from: '2019-12-27', to: '2019-12-27' },
        excludeDomains: ['reddit.com'],
        highlights: { maxCharacters: 100 },
        includeDomains: ['xxx'],
        languages: ['am'],
      },
      limit: 1,
      policies: ['pol_3f9c2a7e5b8d4c1f9a6e0b2d7c4f8a1e'],
      swarm: { id: 'market-research' },
      tags: ['production', 'team-alpha'],
      timeoutOpts: { milliseconds: 1000, behavior: 'fail' },
      zdr: 'enabled',
    });
  });
});
