import ContextDev, { type AgentUpdate } from 'context.dev';

const id = 'agent_' + 'a'.repeat(32);
function list(items: unknown[], next_cursor: string | null = null) {
  return { type: 'list', items, has_more: next_cursor !== null, next_cursor };
}
const started = { id, status: 'queued', output: list([], '0') };
const pending = { id, status: 'queued', output: { type: 'answer', data: null, sources: [] } };
const row = { data: 'Verified', sources: ['https://example.org'] };
const unknown = { input_index: 1, data: null, reason: 'unverified', sources: [] };

function fixture(...responses: Response[]) {
  const requests: Request[] = [];
  const client = new ContextDev({
    apiKey: 'test',
    maxRetries: 0,
    fetch: async (url, init) => {
      requests.push(new Request(url, init));
      const response = responses.shift();
      if (!response) throw new Error('Unexpected request');
      return response;
    },
  });
  return { agent: client.agent, requests };
}

function sse(...events: unknown[]) {
  const bytes = new TextEncoder().encode(
    ': heartbeat\r\n\r\n' + events.map((e) => 'data: ' + JSON.stringify(e) + '\r\n\r\n').join(''),
  );
  return new Response(
    new ReadableStream({
      start(controller) {
        for (const b of bytes) controller.enqueue(Uint8Array.of(b));
        controller.close();
      },
    }),
    { headers: { 'Content-Type': 'text/event-stream' } },
  );
}

test('previews a follow-up, then retrieves only the new run and preserves parent positions', async () => {
  const task = 'Add each founding year';
  const options = { follow_up: { run_id: 'agent_' + 'b'.repeat(32) }, max_credits: 100 };
  const enriched = { ...options, follow_up: { ...options.follow_up, action: 'enrich' } };
  const { agent, requests } = fixture(
    Response.json({ ...enriched, credit_ceiling: 100, planned_results: 2 }),
    Response.json({ ...started, ...enriched }),
    Response.json({
      id,
      ...enriched,
      status: 'completed',
      output: list([{ ...row, input_index: 0 }], '1'),
    }),
    Response.json({ id, ...enriched, status: 'completed', output: list([unknown]) }),
  );
  const preview = await agent.preview(task, options);
  expect(requests[0]!.url).toMatch(/\/agent\/preview$/);
  expect(await requests[0]!.json()).toEqual({ task, ...options });
  expect(preview.credit_ceiling).toBe(100);
  if (!preview.follow_up) throw new Error('Expected a resolved follow-up');
  const policies = ['pol_' + 'e'.repeat(32)];
  const child = await agent.start(task, { ...options, follow_up: preview.follow_up, policies });
  const run = await agent.wait(child.id);
  if (run.output.type !== 'list') throw new Error('Expected a list');
  expect(await requests[1]!.json()).toEqual({ task, ...enriched, policies });
  expect(requests.slice(2).map((request) => new URL(request.url).pathname.split('/').pop())).toEqual([
    id,
    id,
  ]);
  expect(run.follow_up).toEqual(enriched.follow_up);
  expect(run.output.items).toEqual([{ ...row, input_index: 0 }, unknown]);
});

test('keeps a sampled answer warning outside the requested fields', async () => {
  const output = { theme: 'Reliability' };
  const warning = 'This answer covers a sample of the previous results.';
  const { agent } = fixture(
    Response.json(pending),
    Response.json({
      id,
      status: 'completed',
      output: { type: 'answer', data: output, sources: row.sources, coverage_warning: warning },
    }),
  );
  const run = await agent('Identify the main theme', {
    follow_up: { run_id: 'agent_' + 'b'.repeat(32), action: 'answer' },
    output: { schema: { type: 'object', properties: { theme: { type: 'string' } }, required: ['theme'] } },
  });
  expect(run.output.coverage_warning).toBe(warning);
  expect(run.output.data).toEqual(output);
});

test('branches twice from a finished run with independent idempotency keys', async () => {
  const { agent, requests } = fixture(Response.json(started), Response.json(started));
  await agent.start('Find more', { follow_up: { run_id: id, action: 'expand' }, output: { count: 20 } });
  await agent.start('Summarize', { follow_up: { run_id: id, action: 'answer' } });
  expect(await requests[0]!.json()).toEqual({
    task: 'Find more',
    follow_up: { run_id: id, action: 'expand' },
    output: { count: 20 },
  });
  expect(await requests[1]!.json()).toEqual({
    task: 'Summarize',
    follow_up: { run_id: id, action: 'answer' },
  });
  expect(requests[0]!.headers.get('Idempotency-Key')).not.toEqual(
    requests[1]!.headers.get('Idempotency-Key'),
  );
});

test('starts once, follows every page and preserves partial results', async () => {
  const { agent, requests } = fixture(
    Response.json(started),
    Response.json({ id, status: 'incomplete', output: list([row], '1') }),
    Response.json({
      id,
      status: 'incomplete',
      incomplete_reason: 'credit_limit',
      output: list([unknown]),
    }),
  );
  const run = await agent('Research', {
    inputs: ['A', 'A'],
    idempotencyKey: 'retry',
  });
  expect(run.output.items).toEqual([row, unknown]);
  expect(run.status).toEqual('incomplete');
  expect(requests[0]!.headers.get('Idempotency-Key')).toBe('retry');
  expect(await requests[0]!.json()).toEqual({
    task: 'Research',
    inputs: ['A', 'A'],
  });
  expect(requests[2]!.url).toContain('cursor=1');
});

test('streams large enrichments in bounded pages through the final reported row', async () => {
  const rows = Array.from({ length: 501 }, (_, input_index) => ({ ...row, input_index }));
  const { agent, requests } = fixture(
    Response.json(started),
    sse({ id: 'finished', type: 'run.finished', result_count: rows.length, status: 'completed' }),
    Response.json({ output: list(rows.slice(0, 250)) }),
    Response.json({ output: list(rows.slice(250, 500)) }),
    Response.json({ output: list(rows.slice(500)) }),
  );
  const stream = agent.stream('Add revenue', {
    follow_up: { run_id: 'agent_' + 'b'.repeat(32), action: 'enrich' },
    max_credits: 5000,
  });
  for await (const update of stream) expect(update.output.items).toEqual(rows);
  expect(requests.slice(2).map((request) => new URL(request.url).searchParams.get('limit'))).toEqual([
    '250',
    '250',
    '1',
  ]);
});

test('streams UTF-8 frames, resumes across responses, and drains new records once', async () => {
  const { agent, requests } = fixture(
    Response.json(started),
    sse({ id: 'queued', type: 'run.queued' }, { id: 'abc', type: 'source.read', domain: 'café.example' }),
    sse(
      { id: 'def', type: 'results.updated', result_count: 1 },
      { id: 'finished', type: 'run.finished', result_count: 2, status: 'completed' },
    ),
    Response.json({ output: list([row]) }),
    Response.json({ output: list([unknown]) }),
  );
  const updates: AgentUpdate<'list' | 'auto'>[] = [];
  for await (const update of agent.stream('Research', { output: { count: 2 } })) updates.push(update);
  expect(updates.map((u) => u.id)).toEqual(['queued', 'abc', 'def', 'finished']);
  expect(updates[1]).toMatchObject({ domain: 'café.example', run_id: id });
  expect(updates.flatMap((u) => (u.output.type === 'list' ? u.output.items : []))).toEqual([row, unknown]);
  expect(requests[0]!.headers.get('Idempotency-Key')).toBeTruthy();
  expect(requests[2]!.headers.get('Last-Event-ID')).toBe('abc');
  expect(requests[3]!.url).toContain('cursor=0');
  expect(requests[4]!.url).toContain('cursor=1');
});

test('follows an existing ID until 204 without starting another run', async () => {
  const { agent, requests } = fixture(new Response(null, { status: 204 }));
  expect((await agent.events(id, { after: 'finished' }).next()).done).toBe(true);
  expect(requests).toHaveLength(1);
  expect(requests[0]!.method).toBe('GET');
  expect(requests[0]!.headers.get('Last-Event-ID')).toBe('finished');
});

test('aborting a wait interrupts the delay without cancelling the run', async () => {
  const controller = new AbortController();
  const { agent, requests } = fixture(Response.json(started));
  const result = agent.wait(id, { signal: controller.signal });
  setTimeout(() => controller.abort(), 20);
  await expect(result).rejects.toThrow(ContextDev.APIUserAbortError);
  expect(requests.map((r) => r.method)).toEqual(['GET']);
});

test('closing an iterator releases its reader and does not cancel the run', async () => {
  const cancel = jest.fn();
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('data: {"id":"queued","type":"run.queued"}\n\n'));
    },
    cancel,
  });
  const { agent, requests } = fixture(
    new Response(body, { headers: { 'content-type': 'text/event-stream' } }),
  );
  for await (const event of agent.events(id)) {
    expect(event.type).toBe('run.queued');
    break;
  }
  expect(cancel).toHaveBeenCalled();
  expect(requests).toHaveLength(1);
});

test('returns the creation-only secret immediately for webhook consumers', async () => {
  const { agent, requests } = fixture(Response.json({ ...started, webhook_secret: 'one-time' }));
  const run = await agent.start('Research', { webhook: { url: 'https://example.org' } });
  expect(run.webhook_secret).toBe('one-time');
  expect(requests).toHaveLength(1);
});

test('wait returns citations merged after a row first appeared', async () => {
  const final = { ...row, sources: [...row.sources, 'https://other.example'] };
  const { agent, requests } = fixture(
    Response.json({ ...started, status: 'running', output: list([row], '1') }),
    Response.json({ id, status: 'completed', output: list([final]) }),
  );
  const run = await agent.wait(id);
  expect(run.output).toEqual(list([final]));
  expect(requests[1]!.url).toContain('cursor=0');
});

function droppedStream(first?: string) {
  const body = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        if (!first) {
          controller.error(new Error('socket closed'));
          return;
        }
        controller.enqueue(new TextEncoder().encode(first));
        first = undefined;
      },
    },
    { highWaterMark: 0 },
  );
  return new Response(body, { headers: { 'content-type': 'text/event-stream' } });
}

test('resumes after a broken response from the last complete event, ignoring a torn frame', async () => {
  const { agent, requests } = fixture(
    droppedStream('data: {"id":"queued","type":"run.queued"}\n\ndata: {"id":"interrupted"'),
    sse({ id: 'finished', type: 'run.finished', result_count: 0, status: 'completed' }),
  );
  const seen: string[] = [];
  for await (const event of agent.events(id)) seen.push(event.id);
  expect(seen).toEqual(['queued', 'finished']);
  expect(requests).toHaveLength(2);
  expect(requests[1]!.headers.get('Last-Event-ID')).toBe('queued');
});

test('stops after three retries when every response body fails', async () => {
  const { agent, requests } = fixture(...Array.from({ length: 4 }, () => droppedStream()));
  await expect(agent.events(id, { after: 'queued' }).next()).rejects.toThrow(ContextDev.APIConnectionError);
  expect(requests).toHaveLength(4);
  expect(requests.every((request) => request.headers.get('Last-Event-ID') === 'queued')).toBe(true);
});

test('streams an answer exactly once even when the terminal event repeats its count', async () => {
  const { agent, requests } = fixture(
    Response.json(pending),
    sse(
      { id: '0', type: 'run.queued' },
      { id: '1', type: 'results.updated', result_count: 1 },
      { id: '2', type: 'run.finished', result_count: 1, status: 'completed' },
    ),
    Response.json({ id, output: { type: 'answer', ...row } }),
  );
  const seen: (string | null)[] = [];
  for await (const event of agent.stream('What happened?', { output: { type: 'answer' } })) {
    seen.push(event.output.data);
  }
  expect(seen).toEqual([null, 'Verified', null]);
  expect(requests).toHaveLength(3);
});

test('infers required, optional, nullable and nested data from a schema literal', async () => {
  const data = { name: 'Acme', deals: [{ year: 2026 }], value: null };
  const { agent } = fixture(
    Response.json(started),
    Response.json({ id, status: 'completed', output: list([{ data, sources: [] }, unknown]) }),
  );
  const run = await agent('Find companies', {
    output: {
      type: 'list',
      schema: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          public: { type: 'boolean' },
          value: { type: ['number', 'null'] },
          deals: {
            type: 'array',
            items: { type: 'object', properties: { year: { type: 'integer' } }, required: ['year'] },
          },
        },
        required: ['name', 'deals', 'value'],
      },
    },
  });
  const item = run.output.items[0]!;
  if (item.data === null) throw Error('Expected data');
  const name: string = item.data.name;
  const year: number = item.data.deals[0]!.year;
  const value: number | null = item.data.value;
  const isPublic: boolean | undefined = item.data.public;
  expect([name, year, value, isPublic]).toEqual(['Acme', 2026, null, undefined]);
  // @ts-expect-error Optional fields can be absent.
  const required: boolean = item.data.public;
  expect(required).toBeUndefined();
  const unresolved = run.output.items[1]!;
  if (unresolved.data !== null) throw Error('Expected unresolved item');
  const index: number = unresolved.input_index;
  expect(index).toEqual(1);
});

test('distinguishes a pending answer from the two automatic output shapes', async () => {
  const { agent } = fixture(
    Response.json(pending),
    Response.json(pending),
    Response.json({ id, status: 'completed', output: { type: 'answer', ...row } }),
  );
  const queued = await agent.start('Question', { output: { type: 'answer' } });
  const pendingData: string | null = queued.output.data;
  expect(pendingData).toBeNull();
  const run = await agent('Question');
  if (run.output.type === 'answer') expect(run.output.data).toEqual(row.data);
  else throw new Error('Expected answer');
});

test('rejects invalid option combinations at compile time', () => {
  const { agent, requests } = fixture();
  function invalidCalls() {
    // @ts-expect-error Counts belong inside output.
    void agent('Find companies', { count: 2 });
    // @ts-expect-error An answer cannot have a target count.
    void agent.start('Research', { output: { type: 'answer', count: 1 } });
    // @ts-expect-error Enrichment rows come from the previous run.
    void agent.preview('Add fields', { inputs: ['X'], follow_up: { run_id: id, action: 'enrich' } });
    // @ts-expect-error Access policies only apply when starting research.
    void agent.preview('Research', { policies: ['policy'] });
    // @ts-expect-error Explicit enrichment cannot request additional matches.
    void agent.stream('Add fields', { output: { count: 1 }, follow_up: { run_id: id, action: 'enrich' } });
  }
  expect(invalidCalls).toBeDefined();
  expect(requests).toHaveLength(0);
});
test('starts a preview without narrowing', async () => {
  const { agent } = fixture(
    Response.json({ follow_up: { run_id: id, action: 'expand' } }),
    Response.json(started),
  );
  const preview = await agent.preview('More', { follow_up: { run_id: id } });
  await agent.start('More', { follow_up: preview.follow_up });
});

test('streams automatic lists', async () => {
  const { agent } = fixture(
    Response.json({
      id,
      status: 'queued',
      output: { type: 'auto' },
      progress: { completed: 0, total: null },
    }),
    sse(
      { id: 'a', type: 'results.updated', result_count: 1 },
      { id: 'finished', type: 'run.finished', result_count: 1, status: 'completed' },
    ),
    Response.json({ output: list([row]) }),
  );
  const updates = [];
  for await (const event of agent.stream('Find companies')) updates.push(event.output);
  expect(updates).toEqual([
    { type: 'list', items: [row] },
    { type: 'list', items: [] },
  ]);
});

test('keeps auto through a failed plan, including the terminal update', async () => {
  const queued = { id, status: 'queued', output: { type: 'auto' }, progress: { completed: 0, total: null } };
  const failed = { ...queued, status: 'failed', failure: { code: 'PLANNING_FAILED', message: 'No plan' } };
  const { agent } = fixture(
    Response.json(queued),
    Response.json(failed),
    Response.json(queued),
    sse(
      { id: 'queued', type: 'run.queued' },
      { id: 'finished', type: 'run.finished', result_count: 0, status: 'failed' },
    ),
  );
  const run = await agent.start('Find companies');
  expect(run.output.type).toBe('auto');
  expect(run.progress.total).toBeNull();
  expect(await agent.wait(run.id)).toEqual(failed);
  const updates = [];
  for await (const event of agent.stream('Find companies')) updates.push([event.type, event.output.type]);
  expect(updates).toEqual([
    ['run.queued', 'auto'],
    ['run.finished', 'auto'],
  ]);
});

test('keeps generated calls alongside the callable agent', async () => {
  const { agent, requests } = fixture(
    Response.json(started),
    Response.json(started),
    Response.json({ data: [] }),
    Response.json({ data: [] }),
    Response.json(started),
  );
  const run = await agent.create({ task: 'Research' });
  expect((await agent.retrieve(run.id)).id).toBe(id);
  expect((await agent.list()).data).toEqual([]);
  expect((await agent.api.events(run.id)).data).toEqual([]);
  await agent.cancel(run.id);
  expect(requests.map((r) => r.method)).toEqual(['POST', 'GET', 'GET', 'GET', 'POST']);
});

test('aborting interrupts Retry-After while connecting', async () => {
  const controller = new AbortController();
  const fetch = jest.fn(async () => {
    setTimeout(() => controller.abort(), 20);
    return new Response(null, { status: 429, headers: { 'Retry-After': '30' } });
  });
  const client = new ContextDev({ apiKey: 'fixture', fetch });
  await expect(client.agent.events(id, { signal: controller.signal }).next()).rejects.toThrow(
    ContextDev.APIUserAbortError,
  );
  expect(fetch).toHaveBeenCalledTimes(1);
}, 1500);
