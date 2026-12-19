# [![Context.dev TypeScript SDK](https://raw.githubusercontent.com/context-dot-dev/context-typescript-sdk/main/docs/assets/context-dev-typescript-sdk.png)](https://www.context.dev/)

[![NPM version](<https://img.shields.io/npm/v/context.dev.svg?label=npm%20(stable)>)](https://npmjs.org/package/context.dev) ![npm bundle size](https://img.shields.io/bundlephobia/minzip/context.dev)

Search the web, turn pages into Markdown, and extract structured data with the Context.dev SDK for TypeScript and JavaScript.

Every web page scrape includes **JavaScript rendering, stealth mode (anti-bot handling), and automatic proxy selection** at [no extra charge](https://www.context.dev/pricing). Context.dev reports a [**99.96% scrape success rate**](https://www.context.dev/). No browser setup or proxy configuration is required.

[Quickstart](#read-a-page-as-markdown) · [Choose a method](#choose-a-method) · [Get an API key](https://www.context.dev/dashboard/api-keys) · [SDK reference](https://github.com/context-dot-dev/context-typescript-sdk/blob/main/api.md) · [Troubleshooting](#troubleshooting)

## Read a page as Markdown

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

Using TypeScript? Save the same code as `scrape.mts`, install `tsx` with `npm install -D tsx`, and run `npx tsx scrape.mts`.

## Search a specific site

This example also works without an API key. Save it as `search.mjs` and run `node search.mjs`. It prints up to three titles and URLs from MDN.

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

## Choose a method

| I have…             | I want…                                               | Call                                                                   | Read from the response                     |
| ------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------ |
| A query             | Ranked links                                          | [`client.search`](https://docs.context.dev/search/overview)            | `results[].title`, `results[].url`         |
| A URL               | Page text                                             | [`client.web.scrape`](https://docs.context.dev/scrape/overview)        | `markdown.data`                            |
| A URL and a schema  | [Structured fields](#extract-fields-from-one-page)    | `client.web.scrape`                                                    | `json.data`, `json.isTruncated`            |
| A domain            | A list of URLs                                        | [`client.web.mapUrls`](https://docs.context.dev/map/overview)          | `urls[].url`                               |
| A starting URL      | [Several pages of text](#read-linked-pages)           | `client.web.webCrawlMd`                                                | `results[].markdown`                       |
| A research question | [An answer with sources](#get-an-answer-with-sources) | `client.web.answers`                                                   | `json_content`, `sources`                  |
| A file to upload    | Document text                                         | `client.parse.handle`                                                  | `markdown`                                 |
| A company domain    | Logos and colors                                      | [`client.brand.lookup`](https://docs.context.dev/brand/overview)       | `brand`                                    |
| A list of URLs      | A background job                                      | [`client.batch.submit`](https://docs.context.dev/batches/overview)     | `id` for `client.batch.retrieve(id)`       |
| A page to watch     | Recurring checks                                      | [`client.monitors.create`](https://docs.context.dev/monitors/overview) | `id` for `client.monitors.listChanges(id)` |

## When do I need a key?

[Keyless requests](https://docs.context.dev/keyless) are rate limited and free. They cover basic Markdown and HTML scrapes and up to 10 web search results. Screenshots, highlights, JSON extraction, other search indexes, and the remaining methods require a key.

[Create a key](https://www.context.dev/dashboard/api-keys) and set it in your server environment. `new ContextDev()` uses it automatically, including for the two examples above. Leave the variable unset to try those examples anonymously.

```sh
export CONTEXT_DEV_API_KEY="your-api-key"
```

### What does a request cost?

At [standard rates](https://www.context.dev/pricing), an authenticated scrape starts at **1 credit per URL**. Browser actions raise the base to 2 credits. Successful JSON extraction adds 4 credits. A basic web search costs 1 credit per 10 results.

Read `page.key_metadata?.credits_consumed` for the actual charge. Keyless responses omit `key_metadata`. A missing page (HTTP 404) can still incur the base charge.

## Extract fields from one page

This example requires a key and costs 5 credits when extraction succeeds at standard rates. Use `jsonParams.schema` to define the fields. Request Markdown in the same call so you can compare the extracted value with the original text.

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

## Read linked pages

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

## Get an answer with sources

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
