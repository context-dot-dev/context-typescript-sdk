// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource people', () => {
  smokeCase('people.enrich:single', { operation: 'enrich', path: '/people/enrich' }, 'enrich', async () => {
    const person = await client.people.enrich({
      social_urls: ['https://www.linkedin.com/in/ada-lovelace/'],
      name: { first: 'Ada', last: 'Lovelace' },
      company: { name: 'Analytical Engines', domain: 'analyticalengines.example' },
    });
  });
  smokeCase('people.search:single', { operation: 'search', path: '/people/search' }, 'search', async () => {
    const person = await client.people.search({ query: 'VPs of sales at solar companies in California' });
  });
});
