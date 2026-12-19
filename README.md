# [![Context.dev TypeScript SDK](https://raw.githubusercontent.com/context-dot-dev/context-typescript-sdk/main/docs/assets/context-dev-typescript-sdk.png)](https://www.context.dev/)

<p align="center">
  <a href="https://npmjs.org/package/context.dev"><img alt="NPM version" src="https://shieldcn.dev/npm/v/context.dev.svg?label=npm%20%28stable%29&amp;size=xs&amp;variant=secondary"></a>
  <a href="https://bundlephobia.com/package/context.dev"><img alt="npm bundle size" src="https://shieldcn.dev/badge/bundle_size-Bundlephobia.svg?size=xs&amp;variant=secondary"></a>
</p>

<p align="center">
  <a href="https://link.context.dev/linkedingh"><picture><source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Follow_us_on_LinkedIn-0A66C2.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=ri:FaLinkedin"><img alt="Follow us on LinkedIn" src="https://shieldcn.dev/badge/Follow_us_on_LinkedIn-0A66C2.svg?size=xs&amp;logoColor=fff&amp;logo=ri:FaLinkedin"></picture></a>
  <a href="https://link.context.dev/xgh"><picture><source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Follow_us_on_X-000000.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=x"><img alt="Follow us on X" src="https://shieldcn.dev/badge/Follow_us_on_X-000000.svg?size=xs&amp;logoColor=fff&amp;logo=x"></picture></a>
  <a href="https://link.context.dev/contextgh"><picture><source media="(max-width: 500px)" srcset="https://shieldcn.dev/badge/Visit_Context.dev-2563EB.svg?size=xs&amp;fontSize=9.25&amp;font=roboto&amp;padX=3&amp;iconSize=9&amp;gap=2&amp;logoColor=fff&amp;logo=data:image/svg%2Bxml;base64%2CPHN2ZyB2aWV3Qm94PSIwIDAgNzcyLjMyIDUzMS4yIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yODcuNTYsMEg3NDUuMjZBMjcuMDYsMjcuMDYsMCwwLDEsNzcyLjMyLDI3LjA2VjQ4NC43N0EyNy4wNiwyNy4wNiwwLDAsMSw3NDUuMjYsNTExLjgzSDI4NC41MUEyNC4wMSwyNC4wMSwwLDAsMSwyNjAuNSw0ODcuODJWMjcuMDZBMjcuMDYsMjcuMDYsMCwwLDEsMjg3LjU2LDBaTTI2MC41LDM1OC4yOGExNTMuNTUsMTUzLjU1LDAsMSwwLDMwNy4xLDBhMTUzLjU1LDE1My41NSwwLDEsMCwtMzA3LjEsMFoiLz48Y2lyY2xlIGN4PSIxNTMuNTUiIGN5PSIzNzcuNjQiIHI9IjE1My41NSIvPjwvc3ZnPg%3D%3D"><img alt="Visit Context.dev" src="https://shieldcn.dev/badge/Visit_Context.dev-2563EB.svg?size=xs&amp;logoColor=fff&amp;logo=data:image/svg%2Bxml;base64%2CPHN2ZyB2aWV3Qm94PSIwIDAgNzcyLjMyIDUzMS4yIj48cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yODcuNTYsMEg3NDUuMjZBMjcuMDYsMjcuMDYsMCwwLDEsNzcyLjMyLDI3LjA2VjQ4NC43N0EyNy4wNiwyNy4wNiwwLDAsMSw3NDUuMjYsNTExLjgzSDI4NC41MUEyNC4wMSwyNC4wMSwwLDAsMSwyNjAuNSw0ODcuODJWMjcuMDZBMjcuMDYsMjcuMDYsMCwwLDEsMjg3LjU2LDBaTTI2MC41LDM1OC4yOGExNTMuNTUsMTUzLjU1LDAsMSwwLDMwNy4xLDBhMTUzLjU1LDE1My41NSwwLDEsMCwtMzA3LjEsMFoiLz48Y2lyY2xlIGN4PSIxNTMuNTUiIGN5PSIzNzcuNjQiIHI9IjE1My41NSIvPjwvc3ZnPg%3D%3D"></picture></a>
</p>

Context.dev lets AI agents search the live web, read pages as Markdown, and get answers with sources. Every web page scrape includes JavaScript rendering, stealth mode, and automatic proxy selection at no extra charge. Context.dev reports a [99.96% scrape success rate](https://www.context.dev/).

This is the official TypeScript and JavaScript SDK. Use it to scrape a single page, map a site, look up brand assets, monitor changes, or crawl and scrape pages in batches.

## Installation

With Node.js 20 or later, run this command in your project directory.

```sh
npm install context.dev
```

## Usage

You can try Scrape and Search without an API key. These requests are free and rate limited. For the other examples, [get an API key](https://www.context.dev/dashboard/api-keys) and set `CONTEXT_DEV_API_KEY` on your server. The SDK reads it automatically.

- **JavaScript** — The examples use ES modules and top-level `await`. Save the Scrape example as `example.mjs` and run `node example.mjs`, or use `.js` with `"type": "module"` in `package.json`.
- **TypeScript** — Use TypeScript 4.9 or later. Install `tsx` with `npm install -D tsx`, save the example as `example.mts`, and run `npx tsx example.mts`.

### Scrape

[Read a page](https://docs.context.dev/api-reference/web-scraping/scrape) as Markdown. Replace `https://example.com` with the URL you want to read.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const page = await client.web.scrape({
  url: 'https://example.com',
  formats: { markdown: true },
});

if (!page.markdown.success) throw new Error(page.markdown.message);
console.log(page.markdown.data);
```

`page.url` is the final URL after redirects. Each requested format has its own `success` flag. If `page.isPartial` is true, check each format’s `error_code` and `message` before using its data.

<details>
<summary>Extract typed JSON with Zod 4</summary>

Run `npm install zod@^4` and set `CONTEXT_DEV_API_KEY`. This TypeScript example sends JSON Schema to the API, then validates the returned fields with Zod.

```ts
import ContextDev from 'context.dev';
import { z } from 'zod';

const client = new ContextDev();
const schema = z.object({ title: z.string().nullable() });
const params: ContextDev.WebScrapeParams = {
  url: 'https://example.com',
  formats: { json: true },
  jsonParams: { schema: z.toJSONSchema(schema) },
};

const page: ContextDev.WebScrapeResponse = await client.web.scrape(params);
if (!page.json.success) throw new Error(page.json.message);
if (page.json.isTruncated) console.warn('Only part of the page was read.');
console.log(schema.parse(page.json.data).title);
```

</details>

<details>
<summary>Runtimes, response headers, and errors</summary>

- The SDK also runs on Bun 1+, Deno 1.28+, Cloudflare Workers, and Vercel Edge. Keep API keys in server-side code.
- Pass a custom `fetch` or `fetchOptions` to `new ContextDev()` to control your application's HTTP connection.
- Use `await client.web.scrape(params).withResponse()` to get both `data` and the HTTP `response`. Use `.asResponse()` for the raw response alone.
- In a `catch` block, narrow the error with `error instanceof ContextDev.APIError` before reading `error.status` or `error.headers?.get('retry-after')`.
- The default timeout is 120,000 milliseconds per attempt. Transient failures can trigger two retries. To change both for one call, pass `{ timeout: 30_000, maxRetries: 0 }` as the second argument to `scrape`.

</details>

### Search

[Search the web](https://docs.context.dev/api-reference/web-scraping/search) for up to three pages on MDN. Without a key, you can request up to 10 web results.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const { results } = await client.search({
  query: 'MDN AbortController',
  index: { id: 'web', includeDomains: ['developer.mozilla.org'] },
  limit: 3,
});

for (const { title, url } of results) console.log(title, url);
```

Results are ranked by relevance. To verify a claim, pass the result’s `url` to [Scrape](#scrape) and read the supporting passage.

### Map

[Discover URLs](https://docs.context.dev/api-reference/web-scraping/map) on one domain. Use `maxLinks` to limit the number of links returned.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const site = await client.web.mapUrls({ domain: 'docs.context.dev', maxLinks: 10 });
if (site.partial) console.warn('The map is incomplete.');
for (const link of site.urls) console.log(link.url, link.title);
```

Page titles can be missing. To read selected URLs, pass them to [Batch scrape](#batch-scrape).

### Answer

[Research a question](https://docs.context.dev/api-reference/web-extraction/answers) across sources. Give `json_format` an example of the output you want.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const answer = await client.web.answers({
  task: 'Which Node.js versions does the Context.dev SDK support? Use docs.context.dev.',
  json_format: { minimum_node_version: '' },
  mode: 'fast',
});

if (answer.partial) console.warn('The answer is incomplete.');
console.log(answer.json_content, answer.sources);
```

Missing values can be `null`. Check the listed sources before citing a specific claim.

### Brand

[Look up a company](https://docs.context.dev/api-reference/brand-intelligence/brand) by domain to get its name, logos, and colors.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const result = await client.brand.lookup({ type: 'by_domain', domain: 'stripe.com' });
if (result.partial) console.warn('Some brand fields may be missing.');
console.log(result.brand.name, result.brand.logos, result.brand.colors);
```

For a company name instead of a domain, pass `{ type: 'by_name', name: 'Stripe' }`.

### Monitor

[Watch a page](https://docs.context.dev/api-reference/monitors/create) for changes. **Running this example starts a recurring daily check that can consume credits.** The first run records a baseline.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const monitor = await client.monitors.create({
  name: 'Context.dev pricing',
  target: { type: 'page', url: 'https://www.context.dev/pricing' },
  schedule: { type: 'interval', frequency: 1, unit: 'days' },
});
console.log(monitor.id, monitor.status);
```

Save `monitor.id`. Read changes with `await client.monitors.listChanges(monitor.id)` or pause checks with `await client.monitors.update(monitor.id, { status: 'paused' })`.

### Batch crawl

Start with one URL and [follow links in the background](https://docs.context.dev/api-reference/batches/submit). This example fetches up to five pages, at most one link away from the starting page.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const batch = await client.batch.submit({
  input: {
    mode: 'crawl',
    data: {
      source: {
        type: 'start_url',
        url: 'https://docs.context.dev',
        controls: { maxUrls: 5, maxDepth: 1 },
      },
      formats: { markdown: true },
    },
  },
});
console.log(batch.id, batch.status);
```

`maxUrls` sets the page budget. Context.dev reserves credits for that many pages and refunds unused credits. Save `batch.id` to [check progress and read results](https://docs.context.dev/batches/results.md#check-status).

### Batch scrape

[Queue a list of known URLs](https://docs.context.dev/api-reference/batches/submit). The batch processes only the pages you supply.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const batch = await client.batch.submit({
  input: {
    mode: 'scrape',
    data: {
      urls: [{ url: 'https://example.com' }, { url: 'https://example.org' }],
      formats: { markdown: true },
    },
  },
});
console.log(batch.id, batch.status);
```

For either batch mode, check `await client.batch.retrieve(batch.id)`. When `status` is `completed`, call `await client.batch.getResults(batch.id)`. Read `data` for individual results and pass `next_cursor` as `cursor` to fetch the next page.

---

[MIT License](https://github.com/context-dot-dev/context-typescript-sdk/blob/main/LICENSE) · [Query string library license](https://github.com/context-dot-dev/context-typescript-sdk/blob/main/src/internal/qs/LICENSE.md)
