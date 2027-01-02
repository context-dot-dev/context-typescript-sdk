import type { Agent, AgentEvent } from '../resources/agent';
import type { ContextDev } from '../client';
import { APIConnectionError, APIUserAbortError, ContextDevError } from '../core/error';
import { castToError } from '../internal/errors';
import { sleep } from '../internal/utils/sleep';
import { uuid4 } from '../internal/utils/uuid';

// A 100,000-row run fits within the read quota without requesting 1,000 large records at a time.
const RESULTS_PER_PAGE = 250;

type Subject = string | Record<string, string | number | boolean | null>;
type Data = string | Record<string, unknown>;
type Kind = 'answer' | 'list';
type RunKind = Kind | 'auto';
type Action = 'expand' | 'enrich' | 'answer';
type FollowUp = { run_id: string; action: Action };

// Contextually type inline JSON Schema literals without requiring a runtime validator.
type Primitive = { string: string; integer: number; number: number; boolean: boolean; null: null };
type JSONType = keyof Primitive | 'array' | 'object';
// Keep literal keys and enum members when TypeScript infers an inline array.
type FieldName = '' | (string & Record<never, never>);
type Literal = FieldName | 0 | (number & Record<never, never>) | boolean | null;
type Schema = {
  type?: JSONType | readonly JSONType[];
  properties?: Record<string, Schema>;
  items?: Schema;
  required?: readonly FieldName[];
  enum?: readonly Literal[];
  const?: Literal;
  anyOf?: readonly Schema[];
  oneOf?: readonly Schema[];
  [key: string]: unknown;
};

type Fields<P, Required> = {
  -readonly [K in keyof P as K extends Required ? K : never]-?: Value<P[K]>;
} & {
  -readonly [K in keyof P as K extends Required ? never : K]?: Value<P[K]>;
};
type ByType<T, S> =
  T extends keyof Primitive ? Primitive[T]
  : T extends 'array' ?
    S extends { items: infer I } ?
      Value<I>[]
    : unknown[]
  : T extends 'object' ?
    S extends { properties: infer P } ?
      Fields<P, S extends { required: readonly (infer K)[] } ? K : never>
    : Record<string, unknown>
  : unknown;
type Value<S> =
  S extends { const: infer V } ? V
  : S extends { enum: readonly (infer V)[] } ? V
  : S extends { anyOf: readonly (infer V)[] } | { oneOf: readonly (infer V)[] } ? Value<V>
  : S extends { type: infer T } ? ByType<T extends readonly unknown[] ? T[number] : T, S>
  : unknown;

type OutputOptions<T extends Kind = Kind> = {
  type?: 'auto' | T;
  schema?: Schema | Record<string, unknown>;
  entity?: never;
  count?: never;
};
type ListOptions = Omit<OutputOptions<'list'>, 'count'> & { count?: number };
type Discovery = Omit<ListOptions, 'entity'> & { entity?: string };
type Scope =
  | { inputs?: never; follow_up?: never; output?: OutputOptions | Discovery }
  | { inputs: readonly Subject[]; follow_up?: never; output?: OutputOptions<'list'> }
  // A preview can return any action. Only shared options are safe before narrowing it.
  | {
      inputs?: never;
      follow_up: { run_id: string; action?: Action } | undefined;
      output?: OutputOptions<never>;
    }
  | { inputs?: never; follow_up: { run_id: string; action?: 'answer' }; output?: OutputOptions<'answer'> }
  | { inputs?: never; follow_up: { run_id: string; action?: 'expand' }; output?: ListOptions }
  | {
      inputs?: never;
      follow_up: { run_id: string; action?: 'expand' | 'enrich' };
      output?: OutputOptions<'list'>;
    };

type ResearchOptions = Scope & {
  effort?: 'fast' | 'ultra' | 'max';
  max_credits?: number;
  signal?: AbortSignal;
};

export type AgentOptions = ResearchOptions & {
  policies?: readonly string[];
  tags?: readonly string[];
  webhook?: { url: string; retry?: { delays_seconds?: readonly number[] } };
  idempotencyKey?: string;
};

type PreviewOptions = ResearchOptions & {
  policies?: never;
  tags?: never;
  webhook?: never;
  idempotencyKey?: never;
};
type DirectOptions = AgentOptions & { webhook?: never };
type Checked<O> = O & Record<Exclude<keyof O, keyof AgentOptions>, never>;
type KindOf<O> =
  O extends { output: { type: 'answer' } } | { follow_up: { action: 'answer' } } ? 'answer'
  : O extends (
    | { output: { type: 'list' } | { count: number } | { entity: string } }
    | { inputs: readonly Subject[] }
    | { follow_up: { action: 'expand' | 'enrich' } }
  ) ?
    'list'
  : Kind;
type RunKindOf<O> =
  O extends { output: { type: Kind } } | { inputs: readonly Subject[] } | { follow_up: { run_id: string } } ?
    KindOf<O>
  : KindOf<O> | 'auto';
type DataOf<O> =
  O extends { output: { schema: infer S } } ?
    S extends { type: 'object' } ?
      Value<S>
    : Record<string, unknown>
  : O extends { output: { type: Kind } } ?
    'schema' extends keyof O['output'] ? Data
    : 'follow_up' extends keyof O ? Data
    : string
  : Data;

export type AgentPreview<T extends Kind = Kind> = {
  follow_up?: FollowUp;
  planned_results: number;
  credit_ceiling: number;
  output: {
    type: T;
    entity: string | null;
    count: number | null;
    schema?: Record<string, unknown>;
    fields: Array<{
      name: string;
      type: string;
      phrase: string | null;
      description: string | null;
      required: boolean;
    }>;
  };
};

type Citation = { sources: string[]; coverage_warning?: string };
export type AgentResult<D = Data> = Citation &
  (
    | { input_index?: number; data: D; reason?: never }
    | { input_index: number; data: null; reason: 'unverified' | 'research_failed' }
  );
type Answer<D> = Citation & { type: 'answer'; data: D | null };
type List<D> = { type: 'list'; items: AgentResult<D>[] };
type Output<T extends RunKind, D> = T extends 'answer' ? Answer<D>
: T extends 'list' ?
  List<D> & {
    entity?: string;
    count: number | null;
    total: number;
    next_cursor: string | null;
    has_more: boolean;
  }
: { type: 'auto' };

type FinalStatus = 'completed' | 'cancelled' | 'failed' | 'incomplete';
type End = { status: FinalStatus; incomplete_reason?: 'credit_limit' | 'insufficient_results' };

export type AgentRun<T extends RunKind = RunKind, D = Data> = {
  id: string;
  follow_up?: FollowUp;
  task: string;
  status: FinalStatus | 'queued' | 'running' | 'cancelling';
  incomplete_reason?: NonNullable<End['incomplete_reason']>;
  output: Output<T, D> & { schema?: Record<string, unknown> };
  effort: 'fast' | 'ultra' | 'max';
  input_count?: number;
  usage: { credits: number; max_credits: number | null };
  progress: { completed: number; total: number | null };
  tags: string[];
  created_at: string;
  completed_at: string | null;
  failure: { code: string; message: string } | null;
  webhook_secret?: string;
};

export type { AgentEvent };

type WatchOptions = { signal?: AbortSignal | undefined; after?: string };
export type AgentUpdate<T extends RunKind = RunKind, D = Data> = AgentEvent & {
  run_id: string;
  output: T extends 'answer' ? Answer<D>
  : T extends 'list' ? List<D>
  : { type: 'auto' };
};

export function createAgent(client: ContextDev, api: Agent) {
  function preview<O extends PreviewOptions = PreviewOptions>(
    task: string,
    options?: Checked<O>,
  ): Promise<AgentPreview<KindOf<O>>>;
  async function preview(task: string, options: PreviewOptions = {}): Promise<AgentPreview> {
    const { signal, ...body } = options;
    return client.post<AgentPreview>('/agent/preview', { body: { ...body, task }, signal });
  }

  function start<O extends AgentOptions = AgentOptions>(
    task: string,
    options?: Checked<O>,
  ): Promise<AgentRun<RunKindOf<O>, DataOf<O>>>;
  async function start(task: string, options: AgentOptions = {}): Promise<AgentRun> {
    const { signal, idempotencyKey, ...body } = options;
    return client.post<AgentRun>('/agent', {
      body: { ...body, task },
      signal,
      headers: { 'Idempotency-Key': idempotencyKey ?? uuid4() },
    });
  }

  function page(id: string, cursor: string, signal?: AbortSignal, limit = RESULTS_PER_PAGE) {
    return client.get<AgentRun>('/agent/' + encodeURIComponent(id), { query: { cursor, limit }, signal });
  }

  async function wait(id: string, { signal }: Pick<WatchOptions, 'signal'> = {}): Promise<AgentRun & End> {
    // Sources can be added to earlier rows until the run ends.
    let run = await page(id, '0', signal, 1);
    while (run.status === 'queued' || run.status === 'running' || run.status === 'cancelling') {
      await sleep(3000, signal);
      run = await page(id, '0', signal, 1);
    }
    const status = run.status;
    if (run.output.type !== 'list') return { ...run, status };
    let output = run.output;
    const items = [...output.items];
    while (output.next_cursor !== null) {
      const cursor = output.next_cursor;
      run = await page(id, cursor, signal);
      if (run.output.type !== 'list' || !run.output.items.length || run.output.next_cursor === cursor)
        throw new ContextDevError('Agent cursor did not advance');
      output = run.output;
      items.push(...output.items);
    }
    return { ...run, status, output: { ...output, items } };
  }

  async function* events(id: string, { signal, after }: WatchOptions = {}): AsyncGenerator<AgentEvent> {
    let last = after;
    let failures = 0;
    while (true) {
      const { response, data } = await api
        .events(id, { stream: true, ...(last && { 'Last-Event-ID': last }) }, { signal, timeout: 120_000 })
        .withResponse();
      if (response.status === 204) return;
      if (!response.headers.get('content-type')?.includes('text/event-stream')) {
        await response.body?.cancel();
        throw new ContextDevError('Expected Agent event stream');
      }
      const opened = Date.now();
      const before = last;
      try {
        for await (const event of data) {
          if (signal?.aborted) throw new APIUserAbortError();
          if (!event?.id || !event.type) throw new ContextDevError('Invalid Agent event');
          last = event.id;
          failures = 0;
          yield event;
          if (event.type === 'run.finished') return;
        }
        // Long idle windows close normally. Bound repeated short, empty disconnects.
        if (last !== before || Date.now() - opened >= 30000) failures = 0;
        else if (++failures > 3) throw new ContextDevError('Agent stream repeatedly disconnected');
      } catch (cause) {
        if (signal?.aborted) throw new APIUserAbortError();
        if (cause instanceof ContextDevError || cause instanceof SyntaxError) throw cause;
        if (++failures > 3)
          throw new APIConnectionError({ message: 'Agent stream disconnected', cause: castToError(cause) });
      }
      await sleep(250 * Math.max(1, failures), signal);
    }
  }

  function stream<O extends DirectOptions = DirectOptions>(
    task: string,
    options?: Checked<O>,
  ): AsyncGenerator<AgentUpdate<RunKindOf<O>, DataOf<O>>>;
  async function* stream(task: string, options: DirectOptions = {}): AsyncGenerator<AgentUpdate> {
    if (options.webhook)
      throw new ContextDevError('Use agent.start() to save your webhook secret before following events.');
    const { id, output: initial } = await start<AgentOptions>(task, options);
    let offset = 0;
    let kind = initial.type;
    for await (const event of events(id, { signal: options.signal })) {
      // Only emit new results, even if the terminal event repeats the last count.
      let output: AgentUpdate['output'] =
        kind === 'auto' ? { type: 'auto' }
        : kind === 'list' ? { type: 'list', items: [] }
        : { type: 'answer', data: null, sources: [] };
      if (event.type === 'results.updated' || event.type === 'run.finished') {
        // Automatic runs are planned after creation: read the run only once results exist.
        while (offset < event.result_count) {
          const run = await page(
            id,
            String(offset),
            options.signal,
            Math.min(RESULTS_PER_PAGE, event.result_count - offset),
          );
          if (output.type === 'auto' && run.output.type === 'list') output = { type: 'list', items: [] };
          if (output.type === 'list' && run.output.type === 'list') {
            if (!run.output.items.length) throw new ContextDevError('Agent cursor did not advance');
            output.items.push(...run.output.items);
            offset += run.output.items.length;
          } else if (
            output.type !== 'list' &&
            run.output.type === 'answer' &&
            run.output.data !== null &&
            event.result_count === 1
          ) {
            output = run.output;
            offset = 1;
          } else throw new ContextDevError('Agent results unavailable at reported position');
        }
      }
      kind = output.type;
      yield { ...event, run_id: id, output };
    }
  }

  function agent<O extends DirectOptions = DirectOptions>(
    task: string,
    options?: Checked<O>,
  ): Promise<AgentRun<RunKindOf<O>, DataOf<O>> & End>;
  async function agent(task: string, options: AgentOptions & { webhook?: never } = {}) {
    if (options.webhook)
      throw new ContextDevError('Use agent.start() to save your webhook secret before following events.');
    const run = await start<AgentOptions>(task, options);
    return wait(run.id, { signal: options.signal });
  }

  // The callable preview and events signatures predate the generated resource.
  const methods: Pick<Agent, 'create' | 'retrieve' | 'list' | 'cancel'> = {
    create: api.create.bind(api),
    retrieve: api.retrieve.bind(api),
    list: api.list.bind(api),
    cancel: api.cancel.bind(api),
  };
  return Object.assign(agent, methods, {
    api,
    preview,
    start,
    wait,
    events,
    stream,
  });
}
