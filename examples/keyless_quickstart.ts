/**
 * Keyless quickstart for Context.dev `/web/search` and `/web/scrape`.
 *
 * Run without setting `CONTEXT_DEV_API_KEY` (or even when it is set in your
 * environment) by passing `{ apiKey: '' }`:
 *
 *   npx ts-node -r tsconfig-paths/register examples/keyless_quickstart.ts
 */

import ContextDev from 'context.dev';

async function main() {
  // Passing `apiKey: ''` opts into explicitly keyless requests even if
  // `CONTEXT_DEV_API_KEY` is exported in your shell environment.
  const client = new ContextDev({ apiKey: '' });

  try {
    const { data: search, response } = await client.web
      .search({ query: 'Context.dev API documentation' })
      .withResponse();
    const remaining = response.headers.get('x-ratelimit-remaining') ?? 'unknown';
    console.log(`Search succeeded (X-RateLimit-Remaining: ${remaining})`);
    const first = search.results?.[0];
    if (first) {
      console.log(`Top result: ${first.title} (${first.url})`);
    }

    const page = await client.web.scrape({
      url: 'https://example.com',
      formats: { markdown: true },
    });
    const markdown = page.markdown?.data ?? '';
    console.log(`Scraped ${markdown.length} characters of markdown from https://example.com`);
  } catch (err) {
    if (err instanceof ContextDev.RateLimitError) {
      // `KEYLESS_LIMIT_REACHED` and long `Retry-After` (> 60s) responses fail fast
      // (unless the server explicitly overrides via `x-should-retry: true`).
      const retryAfter = err.headers?.get('retry-after');
      console.error(`Rate limited (${err.status}): ${err.message}`);
      if (retryAfter) {
        console.error(`Retry-After: ${retryAfter}`);
      }
      return;
    }
    throw err;
  }
}

void main();
