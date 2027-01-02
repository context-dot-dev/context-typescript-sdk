# ContextDev

Types:

- <code><a href="./src/resources/top-level.ts">SearchResponse</a></code>

Methods:

- <code title="post /search">client.<a href="./src/index.ts">search</a>({ ...params }) -> SearchResponse</code>

# Agent

Types:

- <code><a href="./src/resources/agent.ts">AgentEvent</a></code>
- <code><a href="./src/resources/agent.ts">AgentCreateResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentRetrieveResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentListResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentCancelResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentEventsResponse</a></code>
- <code><a href="./src/resources/agent.ts">AgentPreviewResponse</a></code>

Methods:

- <code title="post /agent">client.agent.<a href="./src/resources/agent.ts">create</a>({ ...params }) -> AgentCreateResponse</code>
- <code title="get /agent/{run_id}">client.agent.<a href="./src/resources/agent.ts">retrieve</a>(runID, { ...params }) -> AgentRetrieveResponse</code>
- <code title="get /agent">client.agent.<a href="./src/resources/agent.ts">list</a>({ ...params }) -> AgentListResponse</code>
- <code title="post /agent/{run_id}/cancel">client.agent.<a href="./src/resources/agent.ts">cancel</a>(runID) -> AgentCancelResponse</code>
- <code title="get /agent/{run_id}/events">client.agent.api.<a href="./src/resources/agent.ts">events</a>(runID, { ...params }) -> AgentEventsResponse</code>
- <code title="post /agent/preview">client.agent.api.<a href="./src/resources/agent.ts">preview</a>({ ...params }) -> AgentPreviewResponse</code>

# Parse

Types:

- <code><a href="./src/resources/parse.ts">ParseHandleResponse</a></code>

Methods:

- <code title="post /parse">client.parse.<a href="./src/resources/parse.ts">handle</a>(body, { ...params }) -> ParseHandleResponse</code>

# Web

Types:

- <code><a href="./src/resources/web.ts">WebAnswersResponse</a></code>
- <code><a href="./src/resources/web.ts">WebExtractCompetitorsResponse</a></code>
- <code><a href="./src/resources/web.ts">WebExtractStyleguideResponse</a></code>
- <code><a href="./src/resources/web.ts">WebMapURLsResponse</a></code>
- <code><a href="./src/resources/web.ts">WebScrapeResponse</a></code>
- <code><a href="./src/resources/web.ts">WebScreenshotResponse</a></code>
- <code><a href="./src/resources/web.ts">WebSearchResponse</a></code>
- <code><a href="./src/resources/web.ts">WebWebCrawlMdResponse</a></code>

Methods:

- <code title="post /web/answers">client.web.<a href="./src/resources/web.ts">answers</a>({ ...params }) -> WebAnswersResponse</code>
- <code title="get /web/competitors">client.web.<a href="./src/resources/web.ts">extractCompetitors</a>({ ...params }) -> WebExtractCompetitorsResponse</code>
- <code title="get /web/styleguide">client.web.<a href="./src/resources/web.ts">extractStyleguide</a>({ ...params }) -> WebExtractStyleguideResponse</code>
- <code title="get /web/urls">client.web.<a href="./src/resources/web.ts">mapUrls</a>({ ...params }) -> WebMapURLsResponse</code>
- <code title="post /web/scrape">client.web.<a href="./src/resources/web.ts">scrape</a>({ ...params }) -> WebScrapeResponse</code>
- <code title="get /web/screenshot">client.web.<a href="./src/resources/web.ts">screenshot</a>({ ...params }) -> WebScreenshotResponse</code>
- <code title="post /web/search">client.web.<a href="./src/resources/web.ts">search</a>({ ...params }) -> WebSearchResponse</code>
- <code title="post /web/crawl">client.web.<a href="./src/resources/web.ts">webCrawlMd</a>({ ...params }) -> WebWebCrawlMdResponse</code>

# Brand

Types:

- <code><a href="./src/resources/brand.ts">LogoAsset</a></code>
- <code><a href="./src/resources/brand.ts">BrandRetrieveResponse</a></code>
- <code><a href="./src/resources/brand.ts">BrandLookupResponse</a></code>
- <code><a href="./src/resources/brand.ts">BrandSearchResponse</a></code>

Methods:

- <code title="post /brand/retrieve">client.brand.<a href="./src/resources/brand.ts">retrieve</a>({ ...params }) -> BrandRetrieveResponse</code>
- <code title="post /brand">client.brand.<a href="./src/resources/brand.ts">lookup</a>({ ...params }) -> BrandLookupResponse</code>
- <code title="get /brand/search">client.brand.<a href="./src/resources/brand.ts">search</a>({ ...params }) -> BrandSearchResponse</code>

# Industry

Types:

- <code><a href="./src/resources/industry.ts">IndustryRetrieveNaicsResponse</a></code>
- <code><a href="./src/resources/industry.ts">IndustryRetrieveSicResponse</a></code>

Methods:

- <code title="get /web/naics">client.industry.<a href="./src/resources/industry.ts">retrieveNaics</a>({ ...params }) -> IndustryRetrieveNaicsResponse</code>
- <code title="get /web/sic">client.industry.<a href="./src/resources/industry.ts">retrieveSic</a>({ ...params }) -> IndustryRetrieveSicResponse</code>

# Utility

Types:

- <code><a href="./src/resources/utility.ts">UtilityPrefetchResponse</a></code>

Methods:

- <code title="post /utility/prefetch">client.utility.<a href="./src/resources/utility.ts">prefetch</a>({ ...params }) -> UtilityPrefetchResponse</code>

# Monitors

Types:

- <code><a href="./src/resources/monitors.ts">WebhookDelivery</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorCreateResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorRetrieveResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorUpdateResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorListResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorDeleteResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorGetCreditUsageResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorGetLimitsResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorListAccountChangesResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorListAccountRunsResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorListChangesResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorListRunsResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorRetrieveChangeResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorRetrieveRunResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorRotateWebhookSecretResponse</a></code>
- <code><a href="./src/resources/monitors.ts">MonitorRunResponse</a></code>

Methods:

- <code title="post /monitors">client.monitors.<a href="./src/resources/monitors.ts">create</a>({ ...params }) -> MonitorCreateResponse</code>
- <code title="get /monitors/{monitor_id}">client.monitors.<a href="./src/resources/monitors.ts">retrieve</a>(monitorID) -> MonitorRetrieveResponse</code>
- <code title="patch /monitors/{monitor_id}">client.monitors.<a href="./src/resources/monitors.ts">update</a>(monitorID, { ...params }) -> MonitorUpdateResponse</code>
- <code title="get /monitors">client.monitors.<a href="./src/resources/monitors.ts">list</a>({ ...params }) -> MonitorListResponse</code>
- <code title="delete /monitors/{monitor_id}">client.monitors.<a href="./src/resources/monitors.ts">delete</a>(monitorID) -> MonitorDeleteResponse</code>
- <code title="get /monitors/credit-usage">client.monitors.<a href="./src/resources/monitors.ts">getCreditUsage</a>({ ...params }) -> MonitorGetCreditUsageResponse</code>
- <code title="get /monitors/limits">client.monitors.<a href="./src/resources/monitors.ts">getLimits</a>() -> MonitorGetLimitsResponse</code>
- <code title="get /monitors/changes">client.monitors.<a href="./src/resources/monitors.ts">listAccountChanges</a>({ ...params }) -> MonitorListAccountChangesResponse</code>
- <code title="get /monitors/runs">client.monitors.<a href="./src/resources/monitors.ts">listAccountRuns</a>({ ...params }) -> MonitorListAccountRunsResponse</code>
- <code title="get /monitors/{monitor_id}/changes">client.monitors.<a href="./src/resources/monitors.ts">listChanges</a>(monitorID, { ...params }) -> MonitorListChangesResponse</code>
- <code title="get /monitors/{monitor_id}/runs">client.monitors.<a href="./src/resources/monitors.ts">listRuns</a>(monitorID, { ...params }) -> MonitorListRunsResponse</code>
- <code title="get /monitors/changes/{change_id}">client.monitors.<a href="./src/resources/monitors.ts">retrieveChange</a>(changeID) -> MonitorRetrieveChangeResponse</code>
- <code title="get /monitors/{monitor_id}/runs/{run_id}">client.monitors.<a href="./src/resources/monitors.ts">retrieveRun</a>(runID, { ...params }) -> MonitorRetrieveRunResponse</code>
- <code title="post /monitors/{monitor_id}/webhook/rotate-secret">client.monitors.<a href="./src/resources/monitors.ts">rotateWebhookSecret</a>(monitorID) -> MonitorRotateWebhookSecretResponse</code>
- <code title="post /monitors/{monitor_id}/run">client.monitors.<a href="./src/resources/monitors.ts">run</a>(monitorID) -> MonitorRunResponse</code>

# Batch

Types:

- <code><a href="./src/resources/batch.ts">Storage</a></code>
- <code><a href="./src/resources/batch.ts">PageErrorCount</a></code>
- <code><a href="./src/resources/batch.ts">Failure</a></code>
- <code><a href="./src/resources/batch.ts">CrawlControls</a></code>
- <code><a href="./src/resources/batch.ts">Intake</a></code>
- <code><a href="./src/resources/batch.ts">BatchRetrieveResponse</a></code>
- <code><a href="./src/resources/batch.ts">BatchListResponse</a></code>
- <code><a href="./src/resources/batch.ts">BatchDeleteResponse</a></code>
- <code><a href="./src/resources/batch.ts">BatchCancelResponse</a></code>
- <code><a href="./src/resources/batch.ts">BatchClearStorageResponse</a></code>
- <code><a href="./src/resources/batch.ts">BatchGetResultsResponse</a></code>
- <code><a href="./src/resources/batch.ts">BatchSetStorageResponse</a></code>
- <code><a href="./src/resources/batch.ts">BatchSubmitResponse</a></code>

Methods:

- <code title="get /batch/{batch_id}">client.batch.<a href="./src/resources/batch.ts">retrieve</a>(batchID) -> BatchRetrieveResponse</code>
- <code title="get /batch/list">client.batch.<a href="./src/resources/batch.ts">list</a>({ ...params }) -> BatchListResponse</code>
- <code title="delete /batch/{batch_id}">client.batch.<a href="./src/resources/batch.ts">delete</a>(batchID) -> BatchDeleteResponse</code>
- <code title="post /batch/{batch_id}/cancel">client.batch.<a href="./src/resources/batch.ts">cancel</a>(batchID) -> BatchCancelResponse</code>
- <code title="delete /batch/storage">client.batch.<a href="./src/resources/batch.ts">clearStorage</a>() -> BatchClearStorageResponse</code>
- <code title="get /batch/{batch_id}/results">client.batch.<a href="./src/resources/batch.ts">getResults</a>(batchID, { ...params }) -> BatchGetResultsResponse</code>
- <code title="put /batch/storage">client.batch.<a href="./src/resources/batch.ts">setStorage</a>({ ...params }) -> BatchSetStorageResponse</code>
- <code title="post /batch/submit">client.batch.<a href="./src/resources/batch.ts">submit</a>({ ...params }) -> BatchSubmitResponse</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks/webhooks.ts">RetryConfig</a></code>

## Deliveries

Types:

- <code><a href="./src/resources/webhooks/deliveries.ts">Attempt</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">Delivery</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliverySummary</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryRetrieveResponse</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryListResponse</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryListAttemptsResponse</a></code>
- <code><a href="./src/resources/webhooks/deliveries.ts">DeliveryRetryResponse</a></code>

Methods:

- <code title="get /webhooks/deliveries/{delivery_id}">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">retrieve</a>(deliveryID, { ...params }) -> DeliveryRetrieveResponse</code>
- <code title="post /webhooks/deliveries">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">list</a>({ ...params }) -> DeliveryListResponse</code>
- <code title="get /webhooks/deliveries/{delivery_id}/attempts">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">listAttempts</a>(deliveryID, { ...params }) -> DeliveryListAttemptsResponse</code>
- <code title="post /webhooks/deliveries/{delivery_id}/retry">client.webhooks.deliveries.<a href="./src/resources/webhooks/deliveries.ts">retry</a>(deliveryID, { ...params }) -> DeliveryRetryResponse</code>

# People

Types:

- <code><a href="./src/resources/people.ts">PersonEnrichResponse</a></code>
- <code><a href="./src/resources/people.ts">PersonSearchResponse</a></code>

Methods:

- <code title="post /people/enrich">client.people.<a href="./src/resources/people.ts">enrich</a>({ ...params }) -> PersonEnrichResponse</code>
- <code title="post /people/search">client.people.<a href="./src/resources/people.ts">search</a>({ ...params }) -> PersonSearchResponse</code>

# News

Types:

- <code><a href="./src/resources/news.ts">NewsSearchResponse</a></code>

Methods:

- <code title="post /news/search">client.news.<a href="./src/resources/news.ts">search</a>({ ...params }) -> NewsSearchResponse</code>

# Scholar

Types:

- <code><a href="./src/resources/scholar.ts">ScholarSearchResponse</a></code>

Methods:

- <code title="post /scholar/search">client.scholar.<a href="./src/resources/scholar.ts">search</a>({ ...params }) -> ScholarSearchResponse</code>

# Logs

Types:

- <code><a href="./src/resources/logs.ts">LogRetrieveResponse</a></code>
- <code><a href="./src/resources/logs.ts">LogListResponse</a></code>

Methods:

- <code title="get /org/logs/{request_id}">client.logs.<a href="./src/resources/logs.ts">retrieve</a>(requestID) -> LogRetrieveResponse</code>
- <code title="get /org/logs">client.logs.<a href="./src/resources/logs.ts">list</a>({ ...params }) -> LogListResponse</code>

# Browser

## Profiles

Types:

- <code><a href="./src/resources/browser/profiles.ts">ProfileListResponse</a></code>

Methods:

- <code title="get /org/browser/profiles">client.browser.profiles.<a href="./src/resources/browser/profiles.ts">list</a>({ ...params }) -> ProfileListResponse</code>

# Feedback

Types:

- <code><a href="./src/resources/feedback.ts">FeedbackSubmitResponse</a></code>

Methods:

- <code title="post /feedback">client.feedback.<a href="./src/resources/feedback.ts">submit</a>({ ...params }) -> FeedbackSubmitResponse</code>
