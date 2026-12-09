# context.dev TypeScript API

Complete reference of every operation, grouped by resource. See [the README](./README.md) for usage and configuration.

## Contents

- [`Parse`](#parse)
  - [Parse a file](#parse-a-file)
- [`Web`](#web)
  - [Answer a research task](#answer-a-research-task)
  - [Find website competitors](#find-website-competitors)
  - [Extract a styleguide](#extract-a-styleguide)
  - [Map URLs](#map-urls)
  - [Scrape Anything](#scrape-anything)
  - [Capture a screenshot](#capture-a-screenshot)
  - [Search the web](#search-the-web)
  - [Crawl a website](#crawl-a-website)
- [`Brand`](#brand)
  - [Retrieve a brand](#retrieve-a-brand)
  - [Auto-complete Brand](#auto-complete-brand)
- [`Industry`](#industry)
  - [Classify NAICS codes](#classify-naics-codes)
  - [Classify SIC codes](#classify-sic-codes)
- [`Utility`](#utility)
  - [Prefetch brand data](#prefetch-brand-data)
- [`Monitors`](#monitors)
  - [Create a monitor](#create-a-monitor)
  - [Retrieve a monitor](#retrieve-a-monitor)
  - [Update a monitor](#update-a-monitor)
  - [List monitors](#list-monitors)
  - [Delete a monitor](#delete-a-monitor)
  - [Retrieve monitor credit usage](#retrieve-monitor-credit-usage)
  - [Retrieve monitor limits](#retrieve-monitor-limits)
  - [List changes for all monitors](#list-changes-for-all-monitors)
  - [List runs for all monitors](#list-runs-for-all-monitors)
  - [List monitor changes](#list-monitor-changes)
  - [List monitor runs](#list-monitor-runs)
  - [Retrieve a monitor change](#retrieve-a-monitor-change)
  - [Retrieve a monitor run](#retrieve-a-monitor-run)
  - [Rotate a monitor webhook secret](#rotate-a-monitor-webhook-secret)
  - [Run a monitor now](#run-a-monitor-now)
- [`Batch`](#batch)
  - [Retrieve a batch](#retrieve-a-batch)
  - [List batches](#list-batches)
  - [Delete a batch](#delete-a-batch)
  - [Cancel a batch](#cancel-a-batch)
  - [List batch results](#list-batch-results)
  - [Submit a batch](#submit-a-batch)
- [`Webhooks`](#webhooks)
  - [`Webhooks Deliveries`](#webhooks-deliveries)
    - [Retrieve a webhook delivery](#retrieve-a-webhook-delivery)
    - [List webhook deliveries](#list-webhook-deliveries)
    - [List webhook delivery attempts](#list-webhook-delivery-attempts)
    - [Retry a webhook delivery](#retry-a-webhook-delivery)
- [`People`](#people)
  - [Enrich a person](#enrich-a-person)
  - [Search people](#search-people)
- [`News`](#news)
  - [Search news](#search-news)
- [`Scholar`](#scholar)
  - [Search Scholar](#search-scholar)
- [`Logs`](#logs)
  - [Retrieve a request log](#retrieve-a-request-log)
  - [List request logs](#list-request-logs)
- [`Browser`](#browser)
  - [`Browser Profiles`](#browser-profiles)
    - [List browser profiles](#list-browser-profiles)
- [`Feedback`](#feedback)
  - [Submit agent feedback](#submit-agent-feedback)

## Setup

```ts
import ContextDev from 'context.dev';

const client = new ContextDev({
  apiKey: process.env['CONTEXT_DEV_API_KEY'], // defaults to the CONTEXT_DEV_API_KEY env var
});
```

## `Parse`

Convert uploaded files, such as PDFs and Office documents, into Markdown.

### Parse a file

Convert a file to Markdown. Handles PDF, Word, Excel, PowerPoint, HTML, XML, CSV, JSON, YAML, source code, subtitles, images, and WARC archives. Send the raw bytes as the request body; set `ocr=true` to read scanned pages and images.

| Direction | Type |
| --- | --- |
| Request | [`ParseHandleParams`](./src/resources/parse.ts) |
| Response | [`ParseHandleResponse`](./src/resources/parse.ts) |

```ts
const parse = await client.parse.handle(new File(['string'], 'string'), {
  includeLinks: true,
  includeImages: false,
  shortenBase64Images: true,
  useMainContentOnly: false,
  ocr: false,
  forceOcr: false,
  describeFigures: false,
  includeNumberedPages: false,
  zdr: 'disabled',
});
```

## `Web`

Answer a research task from the live web in the JSON shape you ask for.

### Answer a research task

Research a task across the live web and Context.dev's company and people data, and get the answer in the JSON shape you provide, with the URLs it used. `fast` (10 credits) suits short lookups; `ultra` (100 credits, the default) reads more sources for deeper research.

| Direction | Type |
| --- | --- |
| Request | [`WebAnswersParams`](./src/resources/web.ts) |
| Response | [`WebAnswersResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.answers({
  mode: 'fast',
  task: 'Find the pricing page URL and plan names for context.dev.',
  json_format: { pricing_page_url: '', plans: [{ name: '' }] },
});
```

### Find website competitors

Find a company's direct competitors from its website and web search results. Each competitor comes with a confidence level and the search results behind it.

| Direction | Type |
| --- | --- |
| Request | [`WebExtractCompetitorsParams`](./src/resources/web.ts) |
| Response | [`WebExtractCompetitorsResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.extractCompetitors({
  domain: 'domain',
  numCompetitors: 5,
  zdr: 'disabled',
});
```

### Extract a styleguide

Extract a website's design system: colors, typography, spacing, shadows, button and card styles, and downloadable font files. Every component style includes ready-to-use CSS.

| Direction | Type |
| --- | --- |
| Request | [`WebExtractStyleguideParams`](./src/resources/web.ts) |
| Response | [`WebExtractStyleguideResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.extractStyleguide({
  maxAgeMs: 7776000000,
});
```

### Map URLs

Map up to 100,000 URLs on a domain, with titles, descriptions, keywords, and language when available. Filter with regex patterns, or rank by topic with `search` for 1 extra credit. Newly discovered URLs can lack metadata.

| Direction | Type |
| --- | --- |
| Request | [`WebMapURLsParams`](./src/resources/web.ts) |
| Response | [`WebMapURLsResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.mapUrls({
  domain: 'stripe.com',
  includeSubdomains: false,
  maxLinks: 10000,
  zdr: 'disabled',
});
```

### Scrape Anything

Turn any URL into Markdown, HTML, a screenshot, images, raw bytes, parsed fields, product data, highlights, or schema-matched JSON in one request. Choose the outputs in `formats`; each one succeeds or fails on its own. Handles PDF, Word, Excel, PowerPoint, and 40 other file formats.

Basic Markdown and HTML scrapes also work without an API key, with rate limits. Other outputs and options need an API key.

| Direction | Type |
| --- | --- |
| Request | [`WebScrapeParams`](./src/resources/web.ts) |
| Response | [`WebScrapeResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.scrape({ url: 'https://example.com', formats: { markdown: true } });
```

### Capture a screenshot

Capture a screenshot of a website's home page, a page type such as pricing, or an exact URL. Returns the visible viewport, a scroll slice, or the full page.

| Direction | Type |
| --- | --- |
| Request | [`WebScreenshotParams`](./src/resources/web.ts) |
| Response | [`WebScreenshotResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.screenshot({
  waitForMs: 3000,
  viewport: { width: 1920, height: 1080 },
  handleCookiePopup: false,
  clearPopups: false,
  maxAgeMs: 86400000,
  zdr: 'disabled',
});
```

### Search the web

Search the web and get ranked results, with optional page Markdown or query-relevant passages for each one. Supports search operators and filters for domain, freshness, country, and language.

Basic searches also work without an API key, with rate limits. Markdown and highlights need an API key.

| Direction | Type |
| --- | --- |
| Request | [`WebSearchParams`](./src/resources/web.ts) |
| Response | [`WebSearchResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.search({ query: 'Stripe API authentication', numResults: 10 });
```

### Crawl a website

Crawl up to 500 pages from a start URL and get each page back as Markdown with metadata. Control scope with depth limits, regex patterns, and subdomain rules. For larger crawls, use a batch.

| Direction | Type |
| --- | --- |
| Request | [`WebWebCrawlMdParams`](./src/resources/web.ts) |
| Response | [`WebWebCrawlMdResponse`](./src/resources/web.ts) |

```ts
const web = await client.web.webCrawlMd({ url: 'https://example.com', maxPages: 10 });
```

## `Brand`

Retrieve a brand's logos, colors, company details, and social links, or find brands by name or domain.

### Retrieve a brand

Look up a brand by domain, company name, work email, stock ticker, page URL, or card transaction descriptor. Returns logos, colors, backdrops, description, industries, address, stock listing, and social links. A `by_direct_url` lookup reads only that page.

| Direction | Type |
| --- | --- |
| Request | [`BrandRetrieveParams`](./src/resources/brand.ts) |
| Response | [`BrandRetrieveResponse`](./src/resources/brand.ts) |

```ts
const brand = await client.brand.retrieve({ type: 'by_domain', domain: 'stripe.com' });
```

### Auto-complete Brand

Autocomplete brand names and domains as a user types, with up to 10 brands ranked by popularity and a ready-to-use logo URL for each. Filter by country and primary language. Pass a returned `domain` to `POST /brand/retrieve` for the full brand profile.

| Direction | Type |
| --- | --- |
| Request | [`BrandSearchParams`](./src/resources/brand.ts) |
| Response | [`BrandSearchResponse`](./src/resources/brand.ts) |

```ts
const brand = await client.brand.search({
  query: 'query',
  autocomplete: true,
  queryBy: ['name', 'domain'],
  typoTolerance: 0,
});
```

## `Industry`

Extract structured data, competitors, styleguides, and fonts from any website.

### Classify NAICS codes

Classify a company into NAICS industry codes.

| Direction | Type |
| --- | --- |
| Request | [`IndustryRetrieveNaicsParams`](./src/resources/industry.ts) |
| Response | [`IndustryRetrieveNaicsResponse`](./src/resources/industry.ts) |

```ts
const industry = await client.industry.retrieveNaics({
  input: 'input',
  minResults: 1,
  maxResults: 5,
  zdr: 'disabled',
});
```

### Classify SIC codes

Classify a company into SIC industry codes.

| Direction | Type |
| --- | --- |
| Request | [`IndustryRetrieveSicParams`](./src/resources/industry.ts) |
| Response | [`IndustryRetrieveSicResponse`](./src/resources/industry.ts) |

```ts
const industry = await client.industry.retrieveSic({
  input: 'input',
  type: 'original_sic',
  minResults: 1,
  maxResults: 5,
  zdr: 'disabled',
});
```

## `Utility`

Prefetch brand and styleguide data so later lookups return sooner.

### Prefetch brand data

Start fetching a domain's brand or styleguide data in the background so a later lookup returns faster. Accepts a domain or a work email.

| Direction | Type |
| --- | --- |
| Request | [`UtilityPrefetchParams`](./src/resources/utility.ts) |
| Response | [`UtilityPrefetchResponse`](./src/resources/utility.ts) |

```ts
const utility = await client.utility.prefetch({ type: 'brand', identifier: { domain: 'stripe.com' } });
```

## `Monitors`

Watch websites on a schedule for exact or meaningful changes.

### Create a monitor

Watch a web page, a sitemap, data extracted from a site, or web search results on a schedule, and get a webhook when something changes. Creating a monitor queues its baseline run right away.

| Direction | Type |
| --- | --- |
| Request | [`MonitorCreateParams`](./src/resources/monitors.ts) |
| Response | [`MonitorCreateResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.create({
  mode: 'web',
  name: 'Acme pricing page',
  target: { type: 'page', url: 'https://acme.com/pricing' },
  change_detection: { type: 'exact' },
  schedule: { type: 'interval', frequency: 6, unit: 'hours' },
  webhook: { url: 'https://example.com/webhook' },
});
```

### Retrieve a monitor

Retrieve a monitor's configuration, status, and current baseline.

| Direction | Type |
| --- | --- |
| Response | [`MonitorRetrieveResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.retrieve('mon_123');
```

### Update a monitor

Change a monitor's settings, or pause and resume it. Changing the target or change detection replaces the baseline and queues a new baseline run.

| Direction | Type |
| --- | --- |
| Request | [`MonitorUpdateParams`](./src/resources/monitors.ts) |
| Response | [`MonitorUpdateResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.update('mon_123', {
  name: 'Acme pricing monitor',
  status: 'active',
  schedule: { type: 'interval', frequency: 1, unit: 'hours' },
  webhook: { url: 'https://example.com/webhook' },
});
```

### List monitors

List your monitors, newest first. Search by name, URL, or instructions, and filter by status, target type, detection type, or tags.

| Direction | Type |
| --- | --- |
| Request | [`MonitorListParams`](./src/resources/monitors.ts) |
| Response | [`MonitorListResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.list();
```

### Delete a monitor

Delete a monitor along with its runs, changes, and baseline. Future runs and pending webhook retries stop.

| Direction | Type |
| --- | --- |
| Response | [`MonitorDeleteResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.delete('mon_123');
```

### Retrieve monitor credit usage

List credits charged per monitor, highest first, from up to the 10,000 most recent runs in the time window. Pass `tag` to report on one group of monitors, such as a single customer's.

| Direction | Type |
| --- | --- |
| Request | [`MonitorGetCreditUsageParams`](./src/resources/monitors.ts) |
| Response | [`MonitorGetCreditUsageResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.getCreditUsage();
```

### Retrieve monitor limits

Retrieve how many monitors your organization has and how many your plan allows.

| Direction | Type |
| --- | --- |
| Response | [`MonitorGetLimitsResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.getLimits();
```

### List changes for all monitors

List detected changes across all your monitors, newest first. Filter by monitor, target type, detection type, tag, or time range.

| Direction | Type |
| --- | --- |
| Request | [`MonitorListAccountChangesParams`](./src/resources/monitors.ts) |
| Response | [`MonitorListAccountChangesResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.listAccountChanges();
```

### List runs for all monitors

List runs across all your monitors, newest first.

| Direction | Type |
| --- | --- |
| Request | [`MonitorListAccountRunsParams`](./src/resources/monitors.ts) |
| Response | [`MonitorListAccountRunsResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.listAccountRuns();
```

### List monitor changes

List a monitor's detected changes, newest first. Each change includes its full diff and evidence.

| Direction | Type |
| --- | --- |
| Request | [`MonitorListChangesParams`](./src/resources/monitors.ts) |
| Response | [`MonitorListChangesResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.listChanges('mon_123');
```

### List monitor runs

List a monitor's runs, newest first.

| Direction | Type |
| --- | --- |
| Request | [`MonitorListRunsParams`](./src/resources/monitors.ts) |
| Response | [`MonitorListRunsResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.listRuns('mon_123');
```

### Retrieve a monitor change

Retrieve a detected change with its summary, diff, URLs, and evidence.

| Direction | Type |
| --- | --- |
| Response | [`MonitorRetrieveChangeResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.retrieveChange('chg_123');
```

### Retrieve a monitor run

Retrieve a run's status, timing, credit charge, and webhook deliveries. If the run found a change, `change_id` points to it.

| Direction | Type |
| --- | --- |
| Request | [`MonitorRetrieveRunParams`](./src/resources/monitors.ts) |
| Response | [`MonitorRetrieveRunResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.retrieveRun('run_123', {
  monitor_id: 'mon_123',
});
```

### Rotate a monitor webhook secret

Replace the monitor's webhook signing secret. The new secret signs every delivery attempt from now on, including retries.

| Direction | Type |
| --- | --- |
| Response | [`MonitorRotateWebhookSecretResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.rotateWebhookSecret('mon_123');
```

### Run a monitor now

Queue a run now without changing the monitor's schedule. Returns the run ID to poll. Paused monitors return `409`.

| Direction | Type |
| --- | --- |
| Response | [`MonitorRunResponse`](./src/resources/monitors.ts) |

```ts
const monitor = await client.monitors.run('mon_123');
```

## `Batch`

Scrape up to 100,000 URLs or crawl a site asynchronously.

### Retrieve a batch

Retrieve a batch's status, progress, and credit usage, plus links to download its results once it finishes. Result files are deleted 180 days after the batch finishes.

| Direction | Type |
| --- | --- |
| Response | [`BatchRetrieveResponse`](./src/resources/batch.ts) |

```ts
const batch = await client.batch.retrieve('batch_9f2c8a');
```

### List batches

List your batches, newest first. Filter by status or tags, or search by batch ID, crawl source, or tag.

| Direction | Type |
| --- | --- |
| Request | [`BatchListParams`](./src/resources/batch.ts) |
| Response | [`BatchListResponse`](./src/resources/batch.ts) |

```ts
const batch = await client.batch.list({
  limit: 25,
});
```

### Delete a batch

Permanently delete a finished batch and its results. Its webhook deliveries can no longer be retried.

| Direction | Type |
| --- | --- |
| Response | [`BatchDeleteResponse`](./src/resources/batch.ts) |

```ts
const batch = await client.batch.delete('batch_9f2c8a');
```

### Cancel a batch

Stop a batch from starting new pages. Pages already in progress finish, then the batch becomes `cancelled` and unused credits are refunded.

| Direction | Type |
| --- | --- |
| Response | [`BatchCancelResponse`](./src/resources/batch.ts) |

```ts
const batch = await client.batch.cancel('batch_9f2c8a');
```

### List batch results

Page through a finished batch's results as JSON. Each record's `result` has the same outputs and per-format errors as `POST /web/scrape`. Results are kept for 180 days after the batch finishes.

| Direction | Type |
| --- | --- |
| Request | [`BatchGetResultsParams`](./src/resources/batch.ts) |
| Response | [`BatchGetResultsResponse`](./src/resources/batch.ts) |

```ts
const batch = await client.batch.getResults('batch_9f2c8a', {
  limit: 25,
});
```

### Submit a batch

Scrape up to 100,000 URLs, or crawl a site, asynchronously with every Scrape Anything format and option from `POST /web/scrape`. Poll `GET /batch/{batch_id}` or pass `webhook` to be notified when the batch finishes. URLs and credits are checked after the batch is accepted, so a batch that fails those checks ends as `failed` with a `failure` code instead of returning an error.

| Direction | Type |
| --- | --- |
| Request | [`BatchSubmitParams`](./src/resources/batch.ts) |
| Response | [`BatchSubmitResponse`](./src/resources/batch.ts) |

```ts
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
```

## `Webhooks`

### `Webhooks Deliveries`

Inspect and retry batch and monitor webhook deliveries.

#### Retrieve a webhook delivery

Retrieve a webhook delivery's status, retry settings, and most recent attempt.

| Direction | Type |
| --- | --- |
| Request | [`DeliveryRetrieveParams`](./src/resources/webhooks/deliveries.ts) |
| Response | [`DeliveryRetrieveResponse`](./src/resources/webhooks/deliveries.ts) |

```ts
const delivery = await client.webhooks.deliveries.retrieve('deliveryId');
```

#### List webhook deliveries

List webhook deliveries for your batches or monitors from the last 30 days, newest first. Filter by source, status, or creation time.

| Direction | Type |
| --- | --- |
| Request | [`DeliveryListParams`](./src/resources/webhooks/deliveries.ts) |
| Response | [`DeliveryListResponse`](./src/resources/webhooks/deliveries.ts) |

```ts
const delivery = await client.webhooks.deliveries.list({ type: 'batch', status: 'failed', limit: 25 });
```

#### List webhook delivery attempts

List a webhook delivery's attempts, newest first.

| Direction | Type |
| --- | --- |
| Request | [`DeliveryListAttemptsParams`](./src/resources/webhooks/deliveries.ts) |
| Response | [`DeliveryListAttemptsResponse`](./src/resources/webhooks/deliveries.ts) |

```ts
const delivery = await client.webhooks.deliveries.listAttempts('deliveryId', {
  limit: 25,
});
```

#### Retry a webhook delivery

Resend a delivery's original payload to the source's current webhook URL, signed with its current secret. Available for 7 days after the event.

| Direction | Type |
| --- | --- |
| Request | [`DeliveryRetryParams`](./src/resources/webhooks/deliveries.ts) |
| Response | [`DeliveryRetryResponse`](./src/resources/webhooks/deliveries.ts) |

```ts
const delivery = await client.webhooks.deliveries.retry('deliveryId', {
  force: false,
});
```

## `People`

Enrich a person from identity clues, or find people with a natural-language query.

### Enrich a person

Match a person from a work email, a profile URL, or a name with company, education, or location context, and get their profile with an identity-match score from 0 to 100. The best candidate is returned even when the match is weak, so set a score threshold for your workflow. `not_found` results are free.

| Direction | Type |
| --- | --- |
| Request | [`PersonEnrichParams`](./src/resources/people.ts) |
| Response | [`PersonEnrichResponse`](./src/resources/people.ts) |

```ts
const person = await client.people.enrich({
  social_urls: ['https://www.linkedin.com/in/ada-lovelace/'],
  name: { first: 'Ada', last: 'Lovelace' },
  company: { name: 'Analytical Engines', domain: 'analyticalengines.example' },
});
```

### Search people

Find people from a plain-language description, such as `VPs of sales at solar companies in California` (`semantic`, the default), or from exact filters such as titles, location and years of experience (`explicit`). Each result includes the current role and employer, location, years of experience, skills, schools, and public profile URLs. Pages with no matches are free.

| Direction | Type |
| --- | --- |
| Request | [`PersonSearchParams`](./src/resources/people.ts) |
| Response | [`PersonSearchResponse`](./src/resources/people.ts) |

```ts
const person = await client.people.search({ query: 'VPs of sales at solar companies in California' });
```

## `News`

Search live and historical news by company or with a natural-language query.

### Search news

Find news about a company by name, domain, ticker, or ISIN, or search all news with a natural-language query. Each article includes its publisher, type of coverage, and, for company searches, whether the company is the main subject. Narrow results by publisher, country, language, article type, or publish date.

| Direction | Type |
| --- | --- |
| Request | [`NewsSearchParams`](./src/resources/news.ts) |
| Response | [`NewsSearchResponse`](./src/resources/news.ts) |

```ts
const news = await client.news.search({
  searchBy: { type: 'entity', entity: { type: 'domain', domain: 'stripe.com' } },
});
```

## `Scholar`

Search full-text academic papers from arXiv and Europe PMC.

### Search Scholar

Search the full text of papers from arXiv and Europe PMC by topic or question. Each result includes the matching passage and a direct link to the full text. Page through up to 250 matches, ranked by relevance or newest first.

| Direction | Type |
| --- | --- |
| Request | [`ScholarSearchParams`](./src/resources/scholar.ts) |
| Response | [`ScholarSearchResponse`](./src/resources/scholar.ts) |

```ts
const scholar = await client.scholar.search({ query: 'CRISPR off-target effects in human cells' });
```

## `Logs`

Inspect your organization's API requests, including retained inputs and responses.

### Retrieve a request log

Retrieve a request's metadata, retained input, and response. A request that just finished can return 404 `NOT_FOUND` for a few seconds, so retry shortly.

| Direction | Type |
| --- | --- |
| Response | [`LogRetrieveResponse`](./src/resources/logs.ts) |

```ts
const log = await client.logs.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### List request logs

List your organization's API requests, newest first. Filter by time, endpoint, API key, status, error code, tags, or text. Includes batch settlements and monitor runs.

| Direction | Type |
| --- | --- |
| Request | [`LogListParams`](./src/resources/logs.ts) |
| Response | [`LogListResponse`](./src/resources/logs.ts) |

```ts
const log = await client.logs.list({
  errors_only: false,
  page: 1,
  limit: 50,
});
```

## `Browser`

### `Browser Profiles`

List the authenticated browser profiles your organization created.

#### List browser profiles

List the browser profiles your organization saved through `POST /web/scrape`, newest first. Pass a profile `id` as `sharedParams.profile.profileId` to scrape as that signed-in user.

| Direction | Type |
| --- | --- |
| Request | [`ProfileListParams`](./src/resources/browser/profiles.ts) |
| Response | [`ProfileListResponse`](./src/resources/browser/profiles.ts) |

```ts
const profile = await client.browser.profiles.list({
  limit: 25,
});
```

## `Feedback`

Report bugs, wrong results, and docs mismatches to the Context.dev team.

### Submit agent feedback

Report a bug, docs mismatch, or wrong result to the Context.dev team. Send `request_id`, `url`, or both. Any API key can submit, and a repeat report for the same `request_id` returns the original feedback.

| Direction | Type |
| --- | --- |
| Request | [`FeedbackSubmitParams`](./src/resources/feedback.ts) |
| Response | [`FeedbackSubmitResponse`](./src/resources/feedback.ts) |

```ts
const feedback = await client.feedback.submit({
  request_id: '3f1c2a6e-8b4d-4c1e-9f0a-2d7b5e6c8a91',
  category: 'bug',
  note: 'Markdown drops the plan comparison table; expected all 4 rows.',
  url: 'https://stripe.com/pricing',
});
```
