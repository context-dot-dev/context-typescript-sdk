// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as AgentAPI from './agent';
import { APIPromise } from '../core/api-promise';
import { Stream } from '../core/streaming';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Give an agent a task and collect an answer or a list as it researches the web.
 */
export class Agent extends APIResource {
  /**
   * Send a task for a report or list. Supply inputs to research known subjects or
   * output.count to discover matches. Use follow_up.run_id to build on existing
   * research in a new, separately billed run. Preview the plan with POST
   * /agent/preview. Read results as they arrive, stream activity or receive a
   * webhook. Check `usage.credits` for charges so far, which may include metered
   * research on unresolved inputs.
   *
   * @example
   * ```ts
   * const agent = await client.agent.create({
   *   task: 'Find Series A fintech startups founded in 2025.',
   * });
   * ```
   */
  create(params: AgentCreateParams, options?: RequestOptions): APIPromise<AgentCreateResponse> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/agent', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Retrieve a run with the results found so far. Poll with the last
   * `output.next_cursor` to get only new list items. Results are kept for 180 days.
   *
   * @example
   * ```ts
   * const agent = await client.agent.retrieve(
   *   'agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b',
   * );
   * ```
   */
  retrieve(
    runID: string,
    query: AgentRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentRetrieveResponse> {
    return this._client.get(path`/agent/${runID}`, { query, ...options });
  }

  /**
   * List your runs, newest first. Filter by status or tags.
   *
   * @example
   * ```ts
   * const agents = await client.agent.list();
   * ```
   */
  list(
    query: AgentListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentListResponse> {
    return this._client.get('/agent', { query, ...options });
  }

  /**
   * Request that a run stop. Results and charges can still change while it is
   * cancelling. Read `usage.credits` on the terminal run for the final charge,
   * including metered work on unresolved inputs. A run that has already ended is
   * returned unchanged.
   *
   * @example
   * ```ts
   * const response = await client.agent.cancel(
   *   'agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b',
   * );
   * ```
   */
  cancel(runID: string, options?: RequestOptions): APIPromise<AgentCancelResponse> {
    return this._client.post(path`/agent/${runID}/cancel`, options);
  }

  /**
   * Poll for public research activity with next_cursor. Set stream=true or send
   * Accept: text/event-stream for an ascending stream. Each SSE data field is one
   * event. Reconnect with Last-Event-ID after 50 seconds or a disconnect. Stop at
   * run.finished. Older runs only include their start and end.
   *
   * @example
   * ```ts
   * const response = await client.agent.api.events(
   *   'agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b',
   * );
   * ```
   */
  events(
    runID: string,
    params?: AgentEventsParamsNonStreaming,
    options?: RequestOptions,
  ): APIPromise<AgentEventsResponse>;
  events(
    runID: string,
    params: AgentEventsParamsStreaming,
    options?: RequestOptions,
  ): APIPromise<Stream<AgentEvent>>;
  events(
    runID: string,
    params?: AgentEventsParamsBase | undefined,
    options?: RequestOptions,
  ): APIPromise<Stream<AgentEvent> | AgentEventsResponse>;
  events(
    runID: string,
    params: AgentEventsParams | undefined = {},
    options?: RequestOptions,
  ): APIPromise<AgentEventsResponse> | APIPromise<Stream<AgentEvent>> {
    const { 'Last-Event-ID': lastEventID, ...query } = params ?? {};
    return this._client.get(path`/agent/${runID}/events`, {
      query,
      ...options,
      headers: buildHeaders([
        { ...(lastEventID != null ? { 'Last-Event-ID': lastEventID } : undefined) },
        options?.headers,
      ]),
      stream: params?.stream ?? false,
    }) as APIPromise<AgentEventsResponse> | APIPromise<Stream<AgentEvent>>;
  }

  /**
   * Inspect the fields, planned results and credit ceiling without starting a run.
   * Copy the output type, optional schema and non-null count or entity into output.
   * Omit fields. For follow-ups, keep follow_up and omit entity and inputs.
   * Previews, follow-ups and runs that need output or list size planning share 30
   * requests per minute per organization.
   *
   * @example
   * ```ts
   * const response = await client.agent.api.preview({
   *   task: 'Find Series A fintech startups founded in 2025.',
   * });
   * ```
   */
  preview(body: AgentPreviewParams, options?: RequestOptions): APIPromise<AgentPreviewResponse> {
    return this._client.post('/agent/preview', { body, ...options });
  }
}

export type AgentEvent =
  | AgentEvent.UnionMember0
  | AgentEvent.UnionMember1
  | AgentEvent.UnionMember2
  | AgentEvent.UnionMember3
  | AgentEvent.UnionMember4
  | AgentEvent.UnionMember5
  | AgentEvent.UnionMember6
  | AgentEvent.UnionMember7
  | AgentEvent.UnionMember8
  | AgentEvent.UnionMember9;

export namespace AgentEvent {
  export interface UnionMember0 {
    id: string;

    created_at: string;

    type: 'run.queued';
  }

  export interface UnionMember1 {
    id: string;

    created_at: string;

    type: 'run.started';
  }

  export interface UnionMember2 {
    id: string;

    created_at: string;

    type: 'run.cancelling';
  }

  export interface UnionMember3 {
    id: string;

    created_at: string;

    scope: 'web' | 'companies' | 'people';

    type: 'search.started';
  }

  export interface UnionMember4 {
    id: string;

    candidates: number;

    created_at: string;

    scope: 'web' | 'companies' | 'people';

    type: 'search.completed';
  }

  export interface UnionMember5 {
    id: string;

    created_at: string;

    domain: string;

    type: 'source.read';
  }

  export interface UnionMember6 {
    id: string;

    created_at: string;

    type: 'research.started';
  }

  export interface UnionMember7 {
    id: string;

    count: number;

    created_at: string;

    type: 'results.checking';
  }

  export interface UnionMember8 {
    id: string;

    added: number;

    created_at: string;

    credits_used: number;

    duplicates: number;

    result_count: number;

    type: 'results.updated';
  }

  export interface UnionMember9 {
    id: string;

    created_at: string;

    credits_used: number;

    result_count: number;

    status: 'completed' | 'incomplete' | 'cancelled' | 'failed';

    type: 'run.finished';

    incomplete_reason?: 'credit_limit' | 'insufficient_results';
  }
}

export interface AgentCreateResponse {
  /**
   * Unique ID of the run.
   */
  id: string;

  /**
   * When the run reached a final status. `null` until then.
   */
  completed_at: string | null;

  /**
   * When the run was created.
   */
  created_at: string;

  effort: 'fast' | 'ultra' | 'max';

  /**
   * Why the run failed. `null` unless `status` is `failed`.
   */
  failure: AgentCreateResponse.Failure | null;

  /**
   * The workflow has not resolved the output yet. Check run status for cancellation
   * or planning failure.
   */
  output:
    | AgentCreateResponse.AgentPendingOutput
    | AgentCreateResponse.AgentAnswerOutput
    | AgentCreateResponse.AgentListOutput;

  progress: AgentCreateResponse.Progress;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * `queued` and `running` are in progress, and `cancelling` is stopping.
   * `completed` finished, `incomplete` ran out of credits or fell short of the
   * requested count, and `cancelled` and `failed` ended early. A run keeps its
   * results however it ends.
   */
  status: 'queued' | 'running' | 'cancelling' | 'completed' | 'incomplete' | 'cancelled' | 'failed';

  /**
   * Tags set when the run was started.
   */
  tags: Array<string>;

  /**
   * The task as submitted.
   */
  task: string;

  usage: AgentCreateResponse.Usage;

  follow_up?: AgentCreateResponse.FollowUp;

  /**
   * For incomplete runs, `credit_limit` means the credit cap or available balance
   * stopped the run. `insufficient_results` means the agent could not find enough
   * supported matches for the requested list size.
   */
  incomplete_reason?: 'credit_limit' | 'insufficient_results';

  /**
   * Number of subjects supplied by the caller.
   */
  input_count?: number;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: AgentCreateResponse.KeyMetadata;

  /**
   * Secret for verifying `X-Context-Signature` on this run's webhook. Returned only
   * here and only when a webhook is set, so store it.
   */
  webhook_secret?: string;
}

export namespace AgentCreateResponse {
  /**
   * Why the run failed. `null` unless `status` is `failed`.
   */
  export interface Failure {
    /**
     * Machine-readable failure code.
     */
    code: string;

    /**
     * Human-readable explanation of the failure.
     */
    message: string;
  }

  /**
   * The workflow has not resolved the output yet. Check run status for cancellation
   * or planning failure.
   */
  export interface AgentPendingOutput {
    type: 'auto';
  }

  export interface AgentAnswerOutput {
    /**
     * The answer, or null when no answer is available.
     */
    data: string | { [key: string]: unknown } | null;

    /**
     * URLs this result came from: the pages it was read on, or the website and
     * profiles of the company or person it describes.
     */
    sources: Array<string>;

    type: 'answer';

    /**
     * Warns about missing details for a named subject or limited coverage in a
     * follow-up, including sampled or shortened rows.
     */
    coverage_warning?: string;

    /**
     * Stored schema when include_schema=true.
     */
    schema?: { [key: string]: unknown };
  }

  export interface AgentListOutput {
    /**
     * Discovery target, or null for open-ended lists, supplied inputs and enrichments.
     */
    count: number | null;

    /**
     * Whether more results are available now.
     */
    has_more: boolean;

    /**
     * Results in input order for supplied subjects, previous result order for
     * enrichment, or discovery order for matches. Additional source links can be added
     * as research continues.
     */
    items: Array<AgentListOutput.Item>;

    /**
     * Pass as `cursor` to get the results after this page. `null` once the run has
     * ended and none remain.
     */
    next_cursor: string | null;

    /**
     * Available rows across all pages, including unresolved positions.
     */
    total: number;

    type: 'list';

    /**
     * Present when a completed list is empty or more than half of requested detail
     * cells are missing across published rows.
     */
    coverage_warning?: string;

    /**
     * The subject of one list row. Pass the entity from preview to keep the same
     * grouping. Use company for one row per organization.
     */
    entity?: string;

    /**
     * Stored schema when include_schema=true.
     */
    schema?: { [key: string]: unknown };
  }

  export namespace AgentListOutput {
    export interface Item {
      /**
       * An object matching the supplied or inferred schema, or Markdown for unstructured
       * results.
       */
      data: string | { [key: string]: unknown } | null;

      /**
       * URLs this result came from: the pages it was read on, or the website and
       * profiles of the company or person it describes.
       */
      sources: Array<string>;

      /**
       * Warns about missing details for a named subject or limited coverage in a
       * follow-up, including sampled or shortened rows.
       */
      coverage_warning?: string;

      /**
       * Zero-based position in inputs, or in the previous run’s results for an
       * enrichment.
       */
      input_index?: number;

      /**
       * Why a subject or enrichment returned null. Unverified results lack sufficient
       * evidence. Research failures can be retried.
       */
      reason?: 'unverified' | 'research_failed';
    }
  }

  export interface Progress {
    /**
     * Number of available results, including unresolved input positions.
     */
    completed: number;

    /**
     * Planned result limit, or null if automatic planning has not completed.
     */
    total: number | null;
  }

  export interface Usage {
    /**
     * Credits charged so far, including metered research on unresolved inputs.
     */
    credits: number;

    max_credits: number | null;
  }

  export interface FollowUp {
    action: 'answer' | 'expand' | 'enrich';

    run_id: string;
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface AgentRetrieveResponse {
  /**
   * Unique ID of the run.
   */
  id: string;

  /**
   * When the run reached a final status. `null` until then.
   */
  completed_at: string | null;

  /**
   * When the run was created.
   */
  created_at: string;

  effort: 'fast' | 'ultra' | 'max';

  /**
   * Why the run failed. `null` unless `status` is `failed`.
   */
  failure: AgentRetrieveResponse.Failure | null;

  /**
   * The workflow has not resolved the output yet. Check run status for cancellation
   * or planning failure.
   */
  output:
    | AgentRetrieveResponse.AgentPendingOutput
    | AgentRetrieveResponse.AgentAnswerOutput
    | AgentRetrieveResponse.AgentListOutput;

  progress: AgentRetrieveResponse.Progress;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * `queued` and `running` are in progress, and `cancelling` is stopping.
   * `completed` finished, `incomplete` ran out of credits or fell short of the
   * requested count, and `cancelled` and `failed` ended early. A run keeps its
   * results however it ends.
   */
  status: 'queued' | 'running' | 'cancelling' | 'completed' | 'incomplete' | 'cancelled' | 'failed';

  /**
   * Tags set when the run was started.
   */
  tags: Array<string>;

  /**
   * The task as submitted.
   */
  task: string;

  usage: AgentRetrieveResponse.Usage;

  follow_up?: AgentRetrieveResponse.FollowUp;

  /**
   * For incomplete runs, `credit_limit` means the credit cap or available balance
   * stopped the run. `insufficient_results` means the agent could not find enough
   * supported matches for the requested list size.
   */
  incomplete_reason?: 'credit_limit' | 'insufficient_results';

  /**
   * Number of subjects supplied by the caller.
   */
  input_count?: number;

  /**
   * Original subjects when include_inputs=true.
   */
  inputs?: Array<string | { [key: string]: string | number | boolean | null }>;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: AgentRetrieveResponse.KeyMetadata;
}

export namespace AgentRetrieveResponse {
  /**
   * Why the run failed. `null` unless `status` is `failed`.
   */
  export interface Failure {
    /**
     * Machine-readable failure code.
     */
    code: string;

    /**
     * Human-readable explanation of the failure.
     */
    message: string;
  }

  /**
   * The workflow has not resolved the output yet. Check run status for cancellation
   * or planning failure.
   */
  export interface AgentPendingOutput {
    type: 'auto';
  }

  export interface AgentAnswerOutput {
    /**
     * The answer, or null when no answer is available.
     */
    data: string | { [key: string]: unknown } | null;

    /**
     * URLs this result came from: the pages it was read on, or the website and
     * profiles of the company or person it describes.
     */
    sources: Array<string>;

    type: 'answer';

    /**
     * Warns about missing details for a named subject or limited coverage in a
     * follow-up, including sampled or shortened rows.
     */
    coverage_warning?: string;

    /**
     * Stored schema when include_schema=true.
     */
    schema?: { [key: string]: unknown };
  }

  export interface AgentListOutput {
    /**
     * Discovery target, or null for open-ended lists, supplied inputs and enrichments.
     */
    count: number | null;

    /**
     * Whether more results are available now.
     */
    has_more: boolean;

    /**
     * Results in input order for supplied subjects, previous result order for
     * enrichment, or discovery order for matches. Additional source links can be added
     * as research continues.
     */
    items: Array<AgentListOutput.Item>;

    /**
     * Pass as `cursor` to get the results after this page. `null` once the run has
     * ended and none remain.
     */
    next_cursor: string | null;

    /**
     * Available rows across all pages, including unresolved positions.
     */
    total: number;

    type: 'list';

    /**
     * Present when a completed list is empty or more than half of requested detail
     * cells are missing across published rows.
     */
    coverage_warning?: string;

    /**
     * The subject of one list row. Pass the entity from preview to keep the same
     * grouping. Use company for one row per organization.
     */
    entity?: string;

    /**
     * Stored schema when include_schema=true.
     */
    schema?: { [key: string]: unknown };
  }

  export namespace AgentListOutput {
    export interface Item {
      /**
       * An object matching the supplied or inferred schema, or Markdown for unstructured
       * results.
       */
      data: string | { [key: string]: unknown } | null;

      /**
       * URLs this result came from: the pages it was read on, or the website and
       * profiles of the company or person it describes.
       */
      sources: Array<string>;

      /**
       * Warns about missing details for a named subject or limited coverage in a
       * follow-up, including sampled or shortened rows.
       */
      coverage_warning?: string;

      /**
       * Zero-based position in inputs, or in the previous run’s results for an
       * enrichment.
       */
      input_index?: number;

      /**
       * Why a subject or enrichment returned null. Unverified results lack sufficient
       * evidence. Research failures can be retried.
       */
      reason?: 'unverified' | 'research_failed';
    }
  }

  export interface Progress {
    /**
     * Number of available results, including unresolved input positions.
     */
    completed: number;

    /**
     * Planned result limit, or null if automatic planning has not completed.
     */
    total: number | null;
  }

  export interface Usage {
    /**
     * Credits charged so far, including metered research on unresolved inputs.
     */
    credits: number;

    max_credits: number | null;
  }

  export interface FollowUp {
    action: 'answer' | 'expand' | 'enrich';

    run_id: string;
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface AgentListResponse {
  /**
   * Runs on this page.
   */
  data: Array<AgentListResponse.Data>;

  /**
   * Whether more runs remain to check after this page.
   */
  has_more: boolean;

  /**
   * Pass as `cursor` to fetch the next page. `null` on the last page.
   */
  next_cursor: string | null;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: AgentListResponse.KeyMetadata;
}

export namespace AgentListResponse {
  /**
   * One run of the agent.
   */
  export interface Data {
    /**
     * Unique ID of the run.
     */
    id: string;

    /**
     * When the run reached a final status. `null` until then.
     */
    completed_at: string | null;

    /**
     * When the run was created.
     */
    created_at: string;

    effort: 'fast' | 'ultra' | 'max';

    /**
     * Why the run failed. `null` unless `status` is `failed`.
     */
    failure: Data.Failure | null;

    /**
     * The workflow has not resolved the output yet. Check run status for cancellation
     * or planning failure.
     */
    output: Data.AgentPendingOutput | Data.AgentAnswerSummary | Data.AgentListSummary;

    progress: Data.Progress;

    /**
     * `queued` and `running` are in progress, and `cancelling` is stopping.
     * `completed` finished, `incomplete` ran out of credits or fell short of the
     * requested count, and `cancelled` and `failed` ended early. A run keeps its
     * results however it ends.
     */
    status: 'queued' | 'running' | 'cancelling' | 'completed' | 'incomplete' | 'cancelled' | 'failed';

    /**
     * Tags set when the run was started.
     */
    tags: Array<string>;

    /**
     * The task as submitted.
     */
    task: string;

    usage: Data.Usage;

    follow_up?: Data.FollowUp;

    /**
     * For incomplete runs, `credit_limit` means the credit cap or available balance
     * stopped the run. `insufficient_results` means the agent could not find enough
     * supported matches for the requested list size.
     */
    incomplete_reason?: 'credit_limit' | 'insufficient_results';

    /**
     * Number of subjects supplied by the caller.
     */
    input_count?: number;
  }

  export namespace Data {
    /**
     * Why the run failed. `null` unless `status` is `failed`.
     */
    export interface Failure {
      /**
       * Machine-readable failure code.
       */
      code: string;

      /**
       * Human-readable explanation of the failure.
       */
      message: string;
    }

    /**
     * The workflow has not resolved the output yet. Check run status for cancellation
     * or planning failure.
     */
    export interface AgentPendingOutput {
      type: 'auto';
    }

    export interface AgentAnswerSummary {
      type: 'answer';
    }

    export interface AgentListSummary {
      /**
       * Discovery target, or null for open-ended lists, supplied inputs and enrichments.
       */
      count: number | null;

      type: 'list';

      /**
       * Present when a completed list is empty or more than half of requested detail
       * cells are missing across published rows.
       */
      coverage_warning?: string;

      /**
       * The subject of one list row. Pass the entity from preview to keep the same
       * grouping. Use company for one row per organization.
       */
      entity?: string;
    }

    export interface Progress {
      /**
       * Number of available results, including unresolved input positions.
       */
      completed: number;

      /**
       * Planned result limit, or null if automatic planning has not completed.
       */
      total: number | null;
    }

    export interface Usage {
      /**
       * Credits charged so far, including metered research on unresolved inputs.
       */
      credits: number;

      max_credits: number | null;
    }

    export interface FollowUp {
      action: 'answer' | 'expand' | 'enrich';

      run_id: string;
    }
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface AgentCancelResponse {
  /**
   * Unique ID of the run.
   */
  id: string;

  /**
   * When the run reached a final status. `null` until then.
   */
  completed_at: string | null;

  /**
   * When the run was created.
   */
  created_at: string;

  effort: 'fast' | 'ultra' | 'max';

  /**
   * Why the run failed. `null` unless `status` is `failed`.
   */
  failure: AgentCancelResponse.Failure | null;

  /**
   * The workflow has not resolved the output yet. Check run status for cancellation
   * or planning failure.
   */
  output:
    | AgentCancelResponse.AgentPendingOutput
    | AgentCancelResponse.AgentAnswerSummary
    | AgentCancelResponse.AgentListSummary;

  progress: AgentCancelResponse.Progress;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * `queued` and `running` are in progress, and `cancelling` is stopping.
   * `completed` finished, `incomplete` ran out of credits or fell short of the
   * requested count, and `cancelled` and `failed` ended early. A run keeps its
   * results however it ends.
   */
  status: 'queued' | 'running' | 'cancelling' | 'completed' | 'incomplete' | 'cancelled' | 'failed';

  /**
   * Tags set when the run was started.
   */
  tags: Array<string>;

  /**
   * The task as submitted.
   */
  task: string;

  usage: AgentCancelResponse.Usage;

  follow_up?: AgentCancelResponse.FollowUp;

  /**
   * For incomplete runs, `credit_limit` means the credit cap or available balance
   * stopped the run. `insufficient_results` means the agent could not find enough
   * supported matches for the requested list size.
   */
  incomplete_reason?: 'credit_limit' | 'insufficient_results';

  /**
   * Number of subjects supplied by the caller.
   */
  input_count?: number;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: AgentCancelResponse.KeyMetadata;
}

export namespace AgentCancelResponse {
  /**
   * Why the run failed. `null` unless `status` is `failed`.
   */
  export interface Failure {
    /**
     * Machine-readable failure code.
     */
    code: string;

    /**
     * Human-readable explanation of the failure.
     */
    message: string;
  }

  /**
   * The workflow has not resolved the output yet. Check run status for cancellation
   * or planning failure.
   */
  export interface AgentPendingOutput {
    type: 'auto';
  }

  export interface AgentAnswerSummary {
    type: 'answer';
  }

  export interface AgentListSummary {
    /**
     * Discovery target, or null for open-ended lists, supplied inputs and enrichments.
     */
    count: number | null;

    type: 'list';

    /**
     * Present when a completed list is empty or more than half of requested detail
     * cells are missing across published rows.
     */
    coverage_warning?: string;

    /**
     * The subject of one list row. Pass the entity from preview to keep the same
     * grouping. Use company for one row per organization.
     */
    entity?: string;
  }

  export interface Progress {
    /**
     * Number of available results, including unresolved input positions.
     */
    completed: number;

    /**
     * Planned result limit, or null if automatic planning has not completed.
     */
    total: number | null;
  }

  export interface Usage {
    /**
     * Credits charged so far, including metered research on unresolved inputs.
     */
    credits: number;

    max_credits: number | null;
  }

  export interface FollowUp {
    action: 'answer' | 'expand' | 'enrich';

    run_id: string;
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface AgentEventsResponse {
  data: Array<AgentEvent>;

  has_more: boolean;

  next_cursor: string | null;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: AgentEventsResponse.KeyMetadata;
}

export namespace AgentEventsResponse {
  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface AgentPreviewResponse {
  /**
   * Maximum credits for the proposed output, effort and result limit, capped by
   * `max_credits` if set. Actual usage can be lower.
   */
  credit_ceiling: number;

  output: AgentPreviewResponse.Output;

  planned_results: number;

  /**
   * Unique ID of this request, also in `X-Request-Id`. Include it when contacting
   * support.
   */
  request_id: string;

  follow_up?: AgentPreviewResponse.FollowUp;

  /**
   * Credits this request used and your remaining balance.
   */
  key_metadata?: AgentPreviewResponse.KeyMetadata;
}

export namespace AgentPreviewResponse {
  export interface Output {
    count: number | null;

    entity: string | null;

    fields: Array<Output.Field>;

    type: 'answer' | 'list';

    /**
     * JSON Schema for one result, omitted for prose. Inferred schemas include every
     * field in each result. Unknown values are null where the schema allows it.
     */
    schema?: { [key: string]: unknown };
  }

  export namespace Output {
    export interface Field {
      description: string | null;

      name: string;

      /**
       * The matching phrase in the task, if present.
       */
      phrase: string | null;

      required: boolean;

      type: string;
    }
  }

  export interface FollowUp {
    action: 'answer' | 'expand' | 'enrich';

    run_id: string;
  }

  /**
   * Credits this request used and your remaining balance.
   */
  export interface KeyMetadata {
    /**
     * Credits charged for this request.
     */
    credits_consumed: number;

    /**
     * Credits your organization has left after this request.
     */
    credits_remaining: number;

    /**
     * True when this request ran above the normal concurrency limit at 2× the usual
     * credit cost.
     */
    burst?: boolean;
  }
}

export interface AgentCreateParams {
  /**
   * Body param: What to find or answer, in plain language, up to 10,000 characters.
   */
  task: string;

  /**
   * Body param: How much work goes into each result. Choose `fast` for speed and
   * lower cost or `max` for deeper research.
   */
  effort?: 'fast' | 'ultra' | 'max';

  /**
   * Body param: Continue a finished run in this workspace. Ask a question, find more
   * matches or enrich each prior result.
   */
  follow_up?: AgentCreateParams.FollowUp;

  /**
   * Body param: Research each supplied name, URL or flat object independently, in
   * order. Provide up to 100 subjects, 4 KiB each and 64 KiB total. Omit
   * output.count.
   */
  inputs?: Array<string | { [key: string]: string | number | boolean | null }>;

  /**
   * Body param: Maximum credits for the run. Each verified result costs at least one
   * credit. If this cap stops the run before it finishes, its status is
   * `incomplete`.
   */
  max_credits?: number;

  /**
   * Body param: Choose an answer or list and define the fields of each result. Omit
   * to infer from the task. A count or entity implies a list.
   */
  output?: AgentCreateParams.Output;

  /**
   * Body param: IDs of access policies to apply to every page the run reads. Access
   * policies must be enabled for your organization.
   */
  policies?: Array<string>;

  /**
   * Body param: Tags to store on the run. Filter `GET /agent` by them later.
   */
  tags?: Array<string>;

  /**
   * Body param: Where to send an event when the run ends. Omit `retry` for a single
   * attempt.
   */
  webhook?: AgentCreateParams.Webhook;

  /**
   * Header param: Use a unique nonblank key for each run. To retry, send the same
   * request with the same nonblank key you sent originally. Reusing the key with a
   * different body returns `409`. If the original `Idempotency-Key` is missing,
   * empty or whitespace-only, deduplication is disabled and a retry may create a
   * second billable run.
   */
  'Idempotency-Key'?: string;
}

export namespace AgentCreateParams {
  /**
   * Continue a finished run in this workspace. Ask a question, find more matches or
   * enrich each prior result.
   */
  export interface FollowUp {
    /**
     * Finished run in this organization with verified results. Each follow-up starts a
     * new run with an independent spending limit.
     */
    run_id: string;

    /**
     * Inferred by default. Ask one question, expand a discovery list with additional
     * matches, or enrich every previous row. Enriching more than 50 rows requires
     * max_credits.
     */
    action?: 'answer' | 'expand' | 'enrich';
  }

  /**
   * Choose an answer or list and define the fields of each result. Omit to infer
   * from the task. A count or entity implies a list.
   */
  export interface Output {
    /**
     * Number of distinct matches to discover. A short run returns incomplete. Without
     * a requested count, complete lists use an estimated limit (1000 if unknown) and
     * other lists default to 10. These limits are ceilings, not targets.
     */
    count?: number;

    /**
     * The subject of one list row. Pass the entity from preview to keep the same
     * grouping. Use company for one row per organization.
     */
    entity?: string;

    /**
     * JSON Schema for one result’s `data`. Use a top-level object even for lists.
     * Explicit answer and list runs without a schema return Markdown.
     */
    schema?: { [key: string]: unknown };

    /**
     * Defaults to `auto`, which infers the output and fields from the task. Set
     * `answer` for one response or `list` for separate records.
     */
    type?: 'auto' | 'answer' | 'list';
  }

  /**
   * Where to send an event when the run ends. Omit `retry` for a single attempt.
   */
  export interface Webhook {
    /**
     * Public HTTP or HTTPS URL that receives one event when the run ends.
     */
    url: string;

    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    retry?: Webhook.Retry;
  }

  export namespace Webhook {
    /**
     * Automatic retry settings. Pass `{}` for the default schedule.
     */
    export interface Retry {
      /**
       * Delay before each automatic retry, in seconds, up to 72 hours in total. `[]`
       * turns automatic retries off.
       */
      delays_seconds?: Array<number>;
    }
  }
}

export interface AgentRetrieveParams {
  /**
   * `next_cursor` from an earlier response, to get only the results after it. Omit
   * to start from the first result.
   */
  cursor?: string;

  /**
   * Include the original subjects to edit or repeat this run.
   */
  include_inputs?: boolean;

  /**
   * Include the original output schema for a structured run.
   */
  include_schema?: boolean;

  /**
   * Maximum number of results to return.
   */
  limit?: number;
}

export interface AgentListParams {
  /**
   * Cursor from the previous page's `next_cursor`. Omit for the first page.
   */
  cursor?: string;

  /**
   * Maximum number of runs to return per page.
   */
  limit?: number;

  /**
   * Case-insensitive text in the task or a tag. Each request checks up to 100 runs
   * after other filters. Follow next_cursor even if a page is empty.
   */
  search?: string;

  /**
   * Only return runs with this status.
   */
  status?: 'queued' | 'running' | 'cancelling' | 'completed' | 'incomplete' | 'cancelled' | 'failed';

  /**
   * Comma-separated tags. Returns runs that have any of them.
   */
  tags?: string | Array<string>;
}

export type AgentEventsParams = AgentEventsParamsNonStreaming | AgentEventsParamsStreaming;

export interface AgentEventsParamsBase {
  /**
   * Query param: Fetch activity after this event in the requested order.
   */
  cursor?: string;

  /**
   * Query param: Maximum events per page. A stream can send multiple pages.
   */
  limit?: number;

  /**
   * Query param: Use desc for newest first. Streams use asc.
   */
  order?: 'asc' | 'desc';

  /**
   * Query param: Stream activity as server-sent events. Reconnect with
   * Last-Event-ID.
   */
  stream?: boolean;

  /**
   * Header param: Resume a stream after the last event you processed. This header
   * takes precedence over `cursor` when streaming.
   */
  'Last-Event-ID'?: string;
}

export namespace AgentEventsParams {
  export type AgentEventsParamsNonStreaming = AgentAPI.AgentEventsParamsNonStreaming;
  export type AgentEventsParamsStreaming = AgentAPI.AgentEventsParamsStreaming;
}

export interface AgentEventsParamsNonStreaming extends AgentEventsParamsBase {
  /**
   * Query param: Stream activity as server-sent events. Reconnect with
   * Last-Event-ID.
   */
  stream?: false;
}

export interface AgentEventsParamsStreaming extends AgentEventsParamsBase {
  /**
   * Query param: Stream activity as server-sent events. Reconnect with
   * Last-Event-ID.
   */
  stream: true;
}

export interface AgentPreviewParams {
  /**
   * What to find or answer, in plain language, up to 10,000 characters.
   */
  task: string;

  /**
   * How much work goes into each result. Choose `fast` for speed and lower cost or
   * `max` for deeper research.
   */
  effort?: 'fast' | 'ultra' | 'max';

  /**
   * Continue a finished run in this workspace. Ask a question, find more matches or
   * enrich each prior result.
   */
  follow_up?: AgentPreviewParams.FollowUp;

  /**
   * Research each supplied name, URL or flat object independently, in order. Provide
   * up to 100 subjects, 4 KiB each and 64 KiB total. Omit output.count.
   */
  inputs?: Array<string | { [key: string]: string | number | boolean | null }>;

  /**
   * Maximum credits for the run. Each verified result costs at least one credit. If
   * this cap stops the run before it finishes, its status is `incomplete`.
   */
  max_credits?: number;

  /**
   * Choose an answer or list and define the fields of each result. Omit to infer
   * from the task. A count or entity implies a list.
   */
  output?: AgentPreviewParams.Output;
}

export namespace AgentPreviewParams {
  /**
   * Continue a finished run in this workspace. Ask a question, find more matches or
   * enrich each prior result.
   */
  export interface FollowUp {
    /**
     * Finished run in this organization with verified results. Each follow-up starts a
     * new run with an independent spending limit.
     */
    run_id: string;

    /**
     * Inferred by default. Ask one question, expand a discovery list with additional
     * matches, or enrich every previous row. Enriching more than 50 rows requires
     * max_credits.
     */
    action?: 'answer' | 'expand' | 'enrich';
  }

  /**
   * Choose an answer or list and define the fields of each result. Omit to infer
   * from the task. A count or entity implies a list.
   */
  export interface Output {
    /**
     * Number of distinct matches to discover. A short run returns incomplete. Without
     * a requested count, complete lists use an estimated limit (1000 if unknown) and
     * other lists default to 10. These limits are ceilings, not targets.
     */
    count?: number;

    /**
     * The subject of one list row. Pass the entity from preview to keep the same
     * grouping. Use company for one row per organization.
     */
    entity?: string;

    /**
     * JSON Schema for one result’s `data`. Use a top-level object even for lists.
     * Explicit answer and list runs without a schema return Markdown.
     */
    schema?: { [key: string]: unknown };

    /**
     * Defaults to `auto`, which infers the output and fields from the task. Set
     * `answer` for one response or `list` for separate records.
     */
    type?: 'auto' | 'answer' | 'list';
  }
}

export declare namespace Agent {
  export {
    type AgentEvent as AgentEvent,
    type AgentCreateResponse as AgentCreateResponse,
    type AgentRetrieveResponse as AgentRetrieveResponse,
    type AgentListResponse as AgentListResponse,
    type AgentCancelResponse as AgentCancelResponse,
    type AgentEventsResponse as AgentEventsResponse,
    type AgentPreviewResponse as AgentPreviewResponse,
    type AgentCreateParams as AgentCreateParams,
    type AgentRetrieveParams as AgentRetrieveParams,
    type AgentListParams as AgentListParams,
    type AgentEventsParams as AgentEventsParams,
    type AgentEventsParamsNonStreaming as AgentEventsParamsNonStreaming,
    type AgentEventsParamsStreaming as AgentEventsParamsStreaming,
    type AgentPreviewParams as AgentPreviewParams,
  };
}
