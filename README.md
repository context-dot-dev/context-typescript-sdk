# [![Context.dev TypeScript SDK](https://raw.githubusercontent.com/context-dot-dev/context-typescript-sdk/main/docs/assets/context-dev-typescript-sdk.png)](https://www.context.dev/)

[![NPM version](<https://img.shields.io/npm/v/context.dev.svg?label=npm%20(stable)>)](https://npmjs.org/package/context.dev) ![npm bundle size](https://img.shields.io/bundlephobia/minzip/context.dev)

Search the web, turn pages into Markdown, and extract structured data with the Context.dev SDK for TypeScript and JavaScript.

Every web page scrape includes **JavaScript rendering, stealth mode (anti-bot handling), and automatic proxy selection** at [no extra charge](https://www.context.dev/pricing). Context.dev reports a [**99.96% scrape success rate**](https://www.context.dev/). No browser setup or proxy configuration is required.

[Quickstart](#quickstart) · [Choose a method](#choose-a-method) · [Get an API key](https://www.context.dev/dashboard/api-keys) · [SDK reference](https://github.com/context-dot-dev/context-typescript-sdk/blob/main/api.md) · [Troubleshooting](#troubleshooting)

## Quickstart

**No API key required.** With Node.js 20 or later, install the package in your project.

```sh
npm install context.dev
```

Save this as `scrape.mjs` and run `node scrape.mjs`.

```js
import ContextDev from 'context.dev';

const client = new ContextDev();
const page = await client.web.scrape({
  url: 'https://example.com',
  formats: { markdown: true },
});

if (!page.markdown.success) throw new Error(page.markdown.message);
console.log(page.markdown.data);
```

You should see Markdown explaining what the example domain is for. The text can change. To verify a scrape in code, check `page.markdown.success`. To cite the page, save `page.url`, the final URL after redirects.

For TypeScript, install `tsx` with `npm install -D tsx`. Save a snippet as `example.mts` and run `npx tsx example.mts`. Each example includes its own imports and client.

## Choose a method

The examples follow the [API reference](https://docs.context.dev/api-reference/web-scraping/scrape). Start with [Scrape](#scrape) or [Search](#search) without a key. For everything else, [set your API key](#when-do-i-need-a-key).

| API                                          | Task                   | SDK call                            | Read from the response    |
| -------------------------------------------- | ---------------------- | ----------------------------------- | ------------------------- |
| [Scrape](#scrape)                            | Read one URL           | `client.web.scrape`                 | `markdown.data`           |
| [Scrape JSON](#extract-fields-from-one-page) | Extract fields         | `client.web.scrape`                 | `json.data`               |
| [Search](#search)                            | Find pages             | `client.search`                     | `results[].url`           |
| [Answer](#answer)                            | Research a question    | `client.web.answers`                | `json_content`, `sources` |
| [Brand](#brand)                              | Identify a company     | `client.brand.lookup`               | `brand.name`              |
| [Map](#map)                                  | Discover links         | `client.web.mapUrls`                | `urls[].url`              |
| [Crawl](#crawl)                              | Read linked pages      | `client.web.webCrawlMd`             | `results[].markdown`      |
| [Monitor](#monitor)                          | Watch for changes      | `client.monitors.create`            | `id`                      |
| [Batch](#batch)                              | Queue a list of URLs   | `client.batch.submit`               | `id`                      |
| [People](#search-people)                     | Find professionals     | `client.people.search`              | `results[].profiles`      |
| [Enrichment](#enrich-a-person)               | Check a match          | `client.people.enrich`              | `match.score`             |
| [Companies](#search-companies)               | Find companies         | `client.post('/company/search', …)` | `results[].domain`        |
| [News](#search-news)                         | Track coverage         | `client.news.search`                | `data[].url`              |
| [Scholar](#search-research-papers)           | Find papers            | `client.scholar.search`             | `data[].snippet`          |
| [Parse](#parse-a-file)                       | Read a local document  | `client.parse.handle`               | `markdown`                |
| [Autocomplete](#autocomplete-a-brand-name)   | Suggest brands         | `client.brand.search`               | `results[].domain`        |
| [Prefetch](#prefetch-brand-data)             | Prepare a brand lookup | `client.utility.prefetch`           | `request_id`              |
| [Webhooks](#webhooks)                        | Find failed deliveries | `client.webhooks.deliveries.list`   | `data[].event`            |
| [Logs](#logs)                                | Find failed requests   | `client.logs.list`                  | `data[].status_code`      |
| [Credits](#credits)                          | Check the balance      | `client.get('/org/usage')`          | `credits_remaining`       |
| [Policies](#policies)                        | List access rules      | `client.get('/access-policies')`    | `data[].id`               |
| [Profiles](#profiles)                        | List saved sign-ins    | `client.browser.profiles.list`      | `data[].id`               |
| [Feedback](#feedback)                        | Report an issue        | `client.feedback.submit`            | `feedback_id`             |

## When do I need a key?

[Keyless requests](https://docs.context.dev/keyless) are rate limited and free. They cover basic Markdown and HTML scrapes and up to 10 web search results. Screenshots, highlights, JSON extraction, other search indexes, and the remaining methods require a key.

[Create a key](https://www.context.dev/dashboard/api-keys) and set it in your server environment. `new ContextDev()` uses it automatically, including for basic search and scraping. Leave it unset for anonymous requests.

```sh
export CONTEXT_DEV_API_KEY="your-api-key"
```

### What does a request cost?

At [standard rates](https://www.context.dev/pricing), an authenticated scrape starts at **1 credit per URL**. Browser actions raise the base to 2 credits. Successful JSON extraction adds 4 credits. A basic web search costs 1 credit per 10 results.

For a scrape, read `page.key_metadata?.credits_consumed` for the actual charge. Keyless responses omit `key_metadata`. A missing page (HTTP 404) can still incur the base charge.

## Core APIs

### Scrape

The [quickstart](#quickstart) reads Markdown. To extract structured fields, request JSON alongside the source text.

#### Extract fields from one page

Define the fields in `jsonParams.schema`. This example requires a key and costs 5 credits when extraction succeeds at standard rates.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const page = await client.web.scrape({
  url: 'https://example.com',
  formats: { json: true, markdown: true },
  jsonParams: {
    schema: {
      type: 'object',
      properties: { purpose: { type: ['string', 'null'] } },
      required: ['purpose'],
    },
  },
});

if (!page.json.success) throw new Error(page.json.message);
if (page.json.isTruncated) console.warn('Only part of the page was read.');
console.log(page.json.data, page.url);
if (page.markdown.success) console.log(page.markdown.data);
```

Each format has its own `success` field. It’s `true` for success, `false` for failure, and `null` for an unrequested format. If `page.isPartial` is true, inspect each requested format before using its data.

| To get            | Set in the scrape request                                                                | Read on success                               |
| ----------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------- |
| Rendered HTML     | `formats: { html: true }`                                                                | `page.html.data`                              |
| A screenshot      | `formats: { screenshot: true }`                                                          | `page.screenshot.data` as a base64 data URL   |
| Matching passages | `formats: { highlights: true }, highlightsParams: { query: 'What is this domain for?' }` | `page.highlights.data` as an array of strings |

### Search

Search the web without an API key. Save it as `search.mjs` and run `node search.mjs`. It prints up to three titles and URLs from MDN.

```js
import ContextDev from 'context.dev';

const client = new ContextDev();
const { results } = await client.search({
  query: 'MDN AbortController',
  index: { id: 'web', includeDomains: ['developer.mozilla.org'] },
  limit: 3,
});

for (const { title, url } of results) console.log(title, url);
```

The web index returns one page of results. A result’s `description` is a summary. To verify a claim, read the result’s `url` with `client.web.scrape` and keep the supporting passage.

### Answer

Use [Answers](https://docs.context.dev/answers/overview) for research across pages. This example requires a key and uses Fast mode (10 credits). Pass an example of the desired output in `json_format`. For extraction from one known page, use [Scrape with JSON Schema](#extract-fields-from-one-page).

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

`sources` includes pages the service read. Check that a source supports the specific claim before citing it. A missing value can be `null`.

### Brand

Use [Brand](https://docs.context.dev/brand/overview) when you know the domain. Check `partial` before treating an empty field as a missing asset.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const result = await client.brand.lookup({ type: 'by_domain', domain: 'stripe.com' });
if (result.partial) console.warn('Some brand fields may be missing.');
console.log(result.brand.name, result.brand.logos, result.brand.colors);
```

### Map

[Map](https://docs.context.dev/api-reference/web-scraping/map) returns URLs and available metadata. Pass a bare domain and cap the number of links with `maxLinks`.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const site = await client.web.mapUrls({ domain: 'docs.context.dev', maxLinks: 10 });
if (site.partial) console.warn('The map is incomplete.');
for (const link of site.urls) console.log(link.url, link.title);
```

## Automation

### Crawl

[Map](https://docs.context.dev/map/overview) discovers links on a domain. [Crawl](https://docs.context.dev/crawl/overview) follows links and returns content in the same response. This example requires a key and limits the crawl to three pages at 1 credit per page.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const crawl = await client.web.webCrawlMd({
  url: 'https://docs.context.dev',
  maxPages: 3,
});

if (crawl.partial) console.warn('The crawl returned early.');
for (const { metadata, markdown } of crawl.results) {
  if (metadata.success) console.log(metadata.finalUrl, markdown);
  else console.warn(metadata.sourceUrl, metadata.statusCode);
}
```

### Monitor

[Create a monitor](https://docs.context.dev/api-reference/monitors/create) to check a page daily. **Running this starts recurring checks that can consume credits.** The first run records a baseline. Save the ID to read changes or pause the monitor.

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

To inspect an existing monitor, set `MONITOR_ID` to its ID. To pause it, call `client.monitors.update(id, { status: 'paused' })`.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const id = process.env.MONITOR_ID;
if (!id) throw new Error('Set MONITOR_ID to an existing monitor ID.');
const changes = await client.monitors.listChanges(id, { limit: 5 });
for (const change of changes.data) console.log(change.id, change.detected_at, change.summary);
```

### Batch

[Submit a batch](https://docs.context.dev/api-reference/batches/submit) when you already have the URLs. This queues a background job. Save the ID so you can check progress without submitting the job again.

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

Set `BATCH_ID` to the printed ID. Run the following block again to check progress. When the job finishes, use `next_cursor` to retrieve additional pages.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const id = process.env.BATCH_ID;
if (!id) throw new Error('Set BATCH_ID to an existing batch ID.');
const batch = await client.batch.retrieve(id);
console.log(batch.status);
if (batch.status === 'completed') {
  const page = await client.batch.getResults(id, { limit: 10 });
  for (const item of page.data ?? []) {
    if (item.status === 'ok' && item.result.markdown.success) {
      console.log(item.url, item.result.markdown.data);
    } else console.warn('No Markdown for', item.url);
  }
  console.log('Next cursor', page.next_cursor);
}
```

## Platform

### Standalone APIs

Use `client.search` for ranked links across indexes. The standalone APIs below return specialized records. Company search, credits, and access policies use the [low-level SDK methods](https://docs.context.dev/sdks#use-the-low-level-request-method) in `context.dev@3.43.0`. Their inline types describe the fields each example reads.

#### Search people

Search by role and location. Each result can include multiple public profile URLs.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const people = await client.people.search({ query: 'Design engineers in Toronto' });
for (const person of people.results) console.log(person.name, person.profiles);
```

#### Enrich a person

Set `PROFILE_URL` to a public professional profile you have permission to look up. A candidate can be a weak match. Check the score before using the result.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const url = process.env.PROFILE_URL;
if (!url) throw new Error('Set PROFILE_URL to a public profile URL.');
const { match } = await client.people.enrich({ social_urls: [url] });
if (match.status === 'candidate') console.log(match.score, match.person.current_role_status);
else console.log('No match found.');
```

#### Search companies

Use the [company search endpoint](https://docs.context.dev/api-reference/company/search.md) to get company names and domains.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
type Companies = { results: Array<{ name: string; domain: string }> };
const companies = await client.post<Companies>('/company/search', {
  body: { query: 'Solar energy startups in California' },
});
for (const company of companies.results) console.log(company.name, company.domain);
```

#### Search news

Find coverage of a company by domain. Keep the article URL with its publication date.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const news = await client.news.search({
  searchBy: { type: 'entity', entity: { type: 'domain', domain: 'stripe.com' } },
  limit: 3,
});
for (const article of news.data) console.log(article.published_at, article.title, article.url);
```

#### Search research papers

Read the matching passage and follow the full-text link to check its context.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const papers = await client.scholar.search({ query: 'urban trees and surface temperature', limit: 3 });
for (const paper of papers.data) console.log(paper.title, paper.snippet, paper.full_text_url);
```

#### Parse a file

This uploads `report.pdf` from the current directory. Use a document you can share with Context.dev. The parsed Markdown is a string directly on the response.

```ts
import { createReadStream } from 'node:fs';
import ContextDev from 'context.dev';

const client = new ContextDev();
const document = await client.parse.handle(createReadStream('report.pdf'), { extension: 'pdf' });
console.log(document.markdown);
```

#### Autocomplete a brand name

Show suggestions as someone types. Pass the selected domain to [Brand](#brand).

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const suggestions = await client.brand.search({ query: 'stri' });
for (const brand of suggestions.results) console.log(brand.name, brand.domain);
```

#### Prefetch brand data

Queue a domain before a lookup. Use `client.brand.lookup` to read the resulting profile.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const queued = await client.utility.prefetch({
  type: 'brand',
  identifier: { domain: 'stripe.com' },
});
console.log(queued.request_id, queued.status);
```

### Webhooks

Add `webhook: { url: 'https://your-domain.example/events' }` to a batch or monitor request, replacing the URL with your public endpoint. [Verify incoming events](https://docs.context.dev/webhooks) before reading their payloads. A `batch.completed` event carries `data.batch.id`. A `change.detected` event carries `data.change.monitor_id`.

Find failed deliveries for either source without resending anything.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
for (const type of ['batch', 'monitor'] as const) {
  const deliveries = await client.webhooks.deliveries.list({ type, status: 'failed', limit: 5 });
  for (const delivery of deliveries.data) console.log(delivery.id, delivery.event, delivery.last_error);
}
```

### Logs

Inspect recent failed requests without printing their request or response bodies.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const logs = await client.logs.list({ errors_only: true, limit: 5 });
for (const entry of logs.data) console.log(entry.request_id, entry.status_code);
```

### Credits

Check your organization’s [remaining credits](https://docs.context.dev/api-reference/usage/retrieve) before starting a large job.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const usage = await client.get<{ credits_remaining: number }>('/org/usage');
console.log(usage.credits_remaining);
```

### Policies

List existing access policies. To apply a policy to a search, pass its ID in `policies: [id]`.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
type Policies = { data: Array<{ id: string; name: string }> };
const policies = await client.get<Policies>('/access-policies', { query: { limit: 10 } });
for (const policy of policies.data) console.log(policy.id, policy.name);
```

### Profiles

List saved browser profiles. To use an authorized session in a scrape, pass `sharedParams: { profile: { profileId: id } }`.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const profiles = await client.browser.profiles.list({ limit: 10 });
for (const profile of profiles.data) console.log(profile.id, profile.description);
```

### Feedback

This sends a report to the Context.dev team. Set `REQUEST_ID` to the affected request’s `request_id` and `FEEDBACK_NOTE` to what went wrong. Leave out secrets and personal data.

```ts
import ContextDev from 'context.dev';

const client = new ContextDev();
const requestId = process.env.REQUEST_ID;
const note = process.env.FEEDBACK_NOTE;
if (!requestId || !note) throw new Error('Set REQUEST_ID and FEEDBACK_NOTE before sending.');
const feedback = await client.feedback.submit({ category: 'bug', request_id: requestId, note });
console.log(feedback.feedback_id);
```

## Troubleshooting

If a request fails, catch `ContextDev.APIError` and inspect `error.status` and `error.message`. A successful HTTP response can still contain a failed scrape format.

| Symptom                                 | What to check                                                                                                                                                     |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `KEYLESS_OPTION_REQUIRES_KEY`           | Remove the option named in the message or set `CONTEXT_DEV_API_KEY`.                                                                                              |
| A format failed on a successful request | Inspect that format’s `error_code` and `message`. Keep `page.request_id` for support.                                                                             |
| `401`                                   | Check the key available to the running process.                                                                                                                   |
| `402 USAGE_EXCEEDED`                    | Check the required credits and balance before retrying.                                                                                                           |
| `429`                                   | Respect `Retry-After` when present. Reduce concurrent requests.                                                                                                   |
| A field or method is missing            | Run `npm ls context.dev` and compare your installed types with the [changelog](https://github.com/context-dot-dev/context-typescript-sdk/blob/main/CHANGELOG.md). |

The client waits up to **120,000 ms per attempt** by default. Connection failures and HTTP `408`, `409`, `429`, and `5xx` can trigger two retries. If your application already retries, use `new ContextDev({ maxRetries: 0 })` to avoid multiplying attempts. See [timeouts and retries](https://docs.context.dev/sdks#timeouts-and-retries).

## TypeScript and client configuration

The SDK infers return types. Use `ContextDev.WebScrapeParams` to type a reusable request and `ContextDev.WebScrapeResponse` for its result.

<details>
<summary>Inspect headers, set a timeout, and handle API errors</summary>

```ts
import ContextDev from 'context.dev';

const client = new ContextDev({ timeout: 150_000, maxRetries: 0 });
const params: ContextDev.WebScrapeParams = {
  url: 'https://example.com',
  formats: { markdown: true },
};

try {
  const { data: page, response } = await client.web.scrape(params).withResponse();
  console.log(response.status, page.request_id);
  if (!page.markdown.success) throw new Error(page.markdown.message);
  console.log(page.markdown.data);
} catch (error) {
  if (error instanceof ContextDev.APIError) {
    console.error(error.status, error.message, error.headers?.get('retry-after'));
  }
  throw error;
}
```

Use `.asResponse()` for the raw HTTP response alone. To configure a custom HTTP client, pass `fetch` or `fetchOptions` to `new ContextDev()`. These options control the connection from your application to Context.dev.

Set `CONTEXT_DEV_LOG=debug` for local debugging. Debug logs can include sensitive request and response bodies. The default level is `warn`.

</details>

## Reference

- [TypeScript methods and types](https://github.com/context-dot-dev/context-typescript-sdk/blob/main/api.md) · [Runtime support](https://docs.context.dev/sdks/typescript) · [Contributing](https://github.com/context-dot-dev/context-typescript-sdk/blob/main/CONTRIBUTING.md)
- [Agent quickstart](https://docs.context.dev/agent-quickstart) · [Documentation index for agents](https://docs.context.dev/llms.txt) · [MCP setup](https://docs.context.dev/install-mcp)

### Integrations

[Claude](https://github.com/context-dot-dev/claude-plugin) · [Cursor](https://github.com/context-dot-dev/cursor-plugin) · [Gemini CLI](https://github.com/context-dot-dev/gemini-cli-context) · [LangChain](https://github.com/context-dot-dev/langchain-context) · [Haystack](https://github.com/context-dot-dev/context-haystack)
