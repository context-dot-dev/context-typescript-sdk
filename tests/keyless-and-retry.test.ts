import ContextDev from 'context.dev';

const originalEnv = { ...process.env };

afterEach(() => {
  process.env = { ...originalEnv };
});

describe('keyless auth isolation', () => {
  test('empty or whitespace apiKey runs keyless even when env vars are set', async () => {
    process.env['CONTEXT_DEV_API_KEY'] = 'ctxt_env_secret';
    process.env['CONTEXT_DEV_CUSTOM_HEADERS'] = 'AuThOrIzAtIoN: Bearer leaked\nX-Trace-Id: keep-me';

    const seenHeaders: Headers[] = [];
    const fetch: typeof globalThis.fetch = async (_url, init) => {
      seenHeaders.push(new Headers(init?.headers));
      return new Response(JSON.stringify({ markdown: { data: 'ok' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    const client = new ContextDev({ apiKey: '', fetch });
    expect(client.apiKey).toBeNull();

    await client.web.scrape({ url: 'https://example.com' });
    expect(seenHeaders[0]?.get('authorization')).toBeNull();
    expect(seenHeaders[0]?.get('x-trace-id')).toBe('keep-me');

    // Explicit per-request header override is still honored.
    await client.web.scrape(
      { url: 'https://example.com' },
      { headers: { Authorization: 'Bearer explicit_override' } },
    );
    expect(seenHeaders[1]?.get('authorization')).toBe('Bearer explicit_override');

    const whitespaceClient = new ContextDev({ apiKey: '   ', fetch });
    expect(whitespaceClient.apiKey).toBeNull();
    await whitespaceClient.web.scrape({ url: 'https://example.com' });
    expect(seenHeaders[2]?.get('authorization')).toBeNull();
  });

  test('empty CONTEXT_DEV_API_KEY in env omits malformed Authorization header', async () => {
    process.env['CONTEXT_DEV_API_KEY'] = '';
    const client = new ContextDev();
    expect(client.apiKey).toBeNull();
    const { req } = await client.buildRequest({ path: '/web/scrape', method: 'post' });
    expect(req.headers.get('authorization')).toBeNull();
  });

  test('withOptions preserves keyless mode, keeps key on undefined, and clears auth on empty string', async () => {
    process.env['CONTEXT_DEV_API_KEY'] = 'ctxt_env_secret';
    process.env['CONTEXT_DEV_CUSTOM_HEADERS'] = 'Authorization: Bearer env_leaked';

    const keyless = new ContextDev({ apiKey: '' });
    const copiedKeyless = keyless.withOptions({ maxRetries: 1 });
    expect(copiedKeyless.apiKey).toBeNull();
    const { req: req1 } = await copiedKeyless.buildRequest({ path: '/web/scrape', method: 'post' });
    expect(req1.headers.get('authorization')).toBeNull();

    const authed = new ContextDev({
      apiKey: 'ctxt_explicit',
      defaultHeaders: { AuThOrIzAtIoN: 'Bearer inherited', 'X-Keep': '1' },
    });
    const kept = authed.withOptions({ apiKey: undefined });
    expect(kept.apiKey).toBe('ctxt_explicit');

    const cleared = authed.withOptions({ apiKey: '' });
    expect(cleared.apiKey).toBeNull();
    const { req: req2 } = await cleared.buildRequest({ path: '/web/scrape', method: 'post' });
    expect(req2.headers.get('authorization')).toBeNull();
    expect(req2.headers.get('x-keep')).toBe('1');
  });

  test('preserves explicit null header deletions and withOptions replacement semantics', async () => {
    process.env['CONTEXT_DEV_CUSTOM_HEADERS'] = 'X-Env: ambient';
    const client = new ContextDev({
      apiKey: 'ctxt_secret',
      defaultHeaders: { Authorization: null, Accept: null },
    });
    const { req } = await client.buildRequest({ path: '/web/scrape', method: 'post' });
    expect(req.headers.get('authorization')).toBeNull();
    expect(req.headers.get('accept')).toBeNull();
    expect(req.headers.get('x-env')).toBe('ambient');

    // Switching to keyless preserves non-auth deletion markers.
    const keylessClone = client.withOptions({ apiKey: '' });
    const { req: keylessReq } = await keylessClone.buildRequest({ path: '/web/scrape', method: 'post' });
    expect(keylessReq.headers.get('authorization')).toBeNull();
    expect(keylessReq.headers.get('accept')).toBeNull();

    // Passing defaultHeaders: {} replaces parent defaultHeaders instead of retaining parent Authorization.
    delete process.env['CONTEXT_DEV_CUSTOM_HEADERS'];
    const parent = new ContextDev({
      apiKey: '',
      defaultHeaders: { Authorization: 'Basic parent', 'X-Parent': '1' },
    });
    const replaced = parent.withOptions({ defaultHeaders: {} });
    const { req: replacedReq } = await replaced.buildRequest({ path: '/web/scrape', method: 'post' });
    expect(replacedReq.headers.get('authorization')).toBeNull();
    expect(replacedReq.headers.get('x-parent')).toBeNull();
  });
});

describe('rate-limit-aware 429 retry handling', () => {
  test('KEYLESS_LIMIT_REACHED 429 does not retry', async () => {
    let calls = 0;
    const fetch: typeof globalThis.fetch = async () => {
      calls += 1;
      return new Response(
        JSON.stringify({ error_code: 'KEYLESS_LIMIT_REACHED', message: 'Daily quota reached.' }),
        { status: 429, headers: { 'content-type': 'application/json' } },
      );
    };

    const client = new ContextDev({ apiKey: '', maxRetries: 3, fetch });
    await expect(client.web.scrape({ url: 'https://example.com' })).rejects.toThrow(
      ContextDev.RateLimitError,
    );
    expect(calls).toBe(1);
  });

  test('unrecognized x-should-retry header still inspects KEYLESS_LIMIT_REACHED body', async () => {
    let calls = 0;
    const fetch: typeof globalThis.fetch = async () => {
      calls += 1;
      return new Response(JSON.stringify({ error_code: 'KEYLESS_LIMIT_REACHED' }), {
        status: 429,
        headers: { 'content-type': 'application/json', 'x-should-retry': 'other' },
      });
    };

    const client = new ContextDev({ apiKey: '', maxRetries: 3, fetch });
    await expect(client.web.scrape({ url: 'https://example.com' })).rejects.toThrow(
      ContextDev.RateLimitError,
    );
    expect(calls).toBe(1);
  });

  test('long Retry-After (> 60s) 429 fails fast without retrying or sleeping', async () => {
    let calls = 0;
    const fetch: typeof globalThis.fetch = async () => {
      calls += 1;
      return new Response(JSON.stringify({ error_code: 'RATE_LIMIT_EXCEEDED' }), {
        status: 429,
        headers: { 'content-type': 'application/json', 'retry-after': '3600' },
      });
    };

    const client = new ContextDev({ apiKey: 'ctxt_test', maxRetries: 3, fetch });
    const start = Date.now();
    await expect(client.web.scrape({ url: 'https://example.com' })).rejects.toThrow(
      ContextDev.RateLimitError,
    );
    expect(calls).toBe(1);
    expect(Date.now() - start).toBeLessThan(1000);
  });

  test('short Retry-After (<= 60s) 429 still retries', async () => {
    let calls = 0;
    const fetch: typeof globalThis.fetch = async () => {
      calls += 1;
      if (calls === 1) {
        return new Response(JSON.stringify({ error_code: 'CONCURRENCY_LIMIT' }), {
          status: 429,
          headers: { 'content-type': 'application/json', 'retry-after-ms': '10' },
        });
      }
      return new Response(JSON.stringify({ markdown: { data: '# ok' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    const client = new ContextDev({ apiKey: 'ctxt_test', maxRetries: 2, fetch });
    const page = await client.web.scrape({ url: 'https://example.com' });
    expect(calls).toBe(2);
    expect(page.markdown?.data).toBe('# ok');
  });

  test('x-should-retry: true overrides KEYLESS_LIMIT_REACHED and long Retry-After without 1h sleep', async () => {
    let calls = 0;
    const fetch: typeof globalThis.fetch = async () => {
      calls += 1;
      if (calls === 1) {
        return new Response(JSON.stringify({ error_code: 'KEYLESS_LIMIT_REACHED' }), {
          status: 429,
          headers: {
            'content-type': 'application/json',
            'retry-after': '3600',
            'x-should-retry': 'true',
          },
        });
      }
      return new Response(JSON.stringify({ markdown: { data: 'recovered' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    const client = new ContextDev({ apiKey: '', maxRetries: 2, fetch });
    const start = Date.now();
    const page = await client.web.scrape({ url: 'https://example.com' });
    expect(calls).toBe(2);
    expect(page.markdown?.data).toBe('recovered');
    expect(Date.now() - start).toBeLessThan(2000);
  });

  test('body read failure on 429 cancels stream and retries cleanly', async () => {
    let calls = 0;
    let canceled = false;
    const fetch: typeof globalThis.fetch = async () => {
      calls += 1;
      if (calls === 1) {
        const stream = new ReadableStream({
          cancel() {
            canceled = true;
          },
        });
        const brokenResponse = {
          ok: false,
          status: 429,
          url: 'https://api.context.dev/v1/web/scrape',
          headers: new Headers({ 'content-type': 'application/json' }),
          body: stream,
          text: async () => {
            throw new Error('stream read reset');
          },
        } as unknown as Response;
        return brokenResponse;
      }
      return new Response(JSON.stringify({ markdown: { data: 'recovered' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    const client = new ContextDev({ apiKey: 'ctxt_test', maxRetries: 2, fetch });
    const page = await client.web.scrape({ url: 'https://example.com' });
    expect(calls).toBe(2);
    expect(canceled).toBe(true);
    expect(page.markdown?.data).toBe('recovered');
  });

  test('stalled 429 body honors timeout and user abort cancels cleanly', async () => {
    let calls = 0;
    let canceled = false;
    const fetch: typeof globalThis.fetch = async () => {
      calls += 1;
      if (calls === 1) {
        const stream = new ReadableStream({
          cancel() {
            canceled = true;
          },
        });
        return {
          ok: false,
          status: 429,
          url: 'https://api.context.dev/v1/web/scrape',
          headers: new Headers({ 'content-type': 'application/json', 'retry-after-ms': '5' }),
          body: stream,
          text: () => new Promise<string>(() => {}),
        } as unknown as Response;
      }
      return new Response(JSON.stringify({ markdown: { data: 'after-timeout' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };

    const client = new ContextDev({ apiKey: 'ctxt_test', maxRetries: 2, timeout: 60, fetch });
    const page = await client.web.scrape({ url: 'https://example.com' });
    expect(calls).toBe(2);
    expect(canceled).toBe(true);
    expect(page.markdown?.data).toBe('after-timeout');

    // User abort during stalled 429 body throws APIUserAbortError immediately (no retry).
    let abortCalls = 0;
    const ac = new AbortController();
    const abortFetch: typeof globalThis.fetch = async () => {
      abortCalls += 1;
      setTimeout(() => ac.abort(), 15);
      return {
        ok: false,
        status: 429,
        url: 'https://api.context.dev/v1/web/scrape',
        headers: new Headers({ 'content-type': 'application/json' }),
        body: new ReadableStream(),
        text: () => new Promise<string>(() => {}),
      } as unknown as Response;
    };
    const abortClient = new ContextDev({
      apiKey: 'ctxt_test',
      maxRetries: 3,
      timeout: 5000,
      fetch: abortFetch,
    });
    await expect(
      abortClient.web.scrape({ url: 'https://example.com' }, { signal: ac.signal }),
    ).rejects.toThrow(ContextDev.APIUserAbortError);
    expect(abortCalls).toBe(1);
  });

  test('invalid Retry-After values still retry and retry-after-ms: 0 takes immediate precedence', async () => {
    for (const badHeader of ['90 seconds', 'Infinity']) {
      let calls = 0;
      const fetch: typeof globalThis.fetch = async () => {
        calls += 1;
        if (calls === 1) {
          return new Response(JSON.stringify({ error_code: 'CONCURRENCY_LIMIT' }), {
            status: 429,
            headers: { 'content-type': 'application/json', 'retry-after': badHeader },
          });
        }
        return new Response(JSON.stringify({ markdown: { data: 'ok' } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      };
      const client = new ContextDev({ apiKey: 'ctxt_test', maxRetries: 1, fetch });
      const page = await client.web.scrape({ url: 'https://example.com' });
      expect(calls).toBe(2);
      expect(page.markdown?.data).toBe('ok');
    }

    // retry-after-ms: 0 takes immediate precedence over Retry-After: 5
    let zeroCalls = 0;
    const zeroFetch: typeof globalThis.fetch = async () => {
      zeroCalls += 1;
      if (zeroCalls === 1) {
        return new Response(JSON.stringify({ error_code: 'CONCURRENCY_LIMIT' }), {
          status: 429,
          headers: {
            'content-type': 'application/json',
            'retry-after-ms': '0',
            'retry-after': '5',
          },
        });
      }
      return new Response(JSON.stringify({ markdown: { data: 'fast' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    };
    const start = Date.now();
    const zeroClient = new ContextDev({ apiKey: 'ctxt_test', maxRetries: 1, fetch: zeroFetch });
    const zeroPage = await zeroClient.web.scrape({ url: 'https://example.com' });
    expect(zeroCalls).toBe(2);
    expect(zeroPage.markdown?.data).toBe('fast');
    expect(Date.now() - start).toBeLessThan(1000);
  });

  test('deeply nested terminal 429 JSON throws RateLimitError instead of RangeError', async () => {
    const deepPayload = `{"error_code":"KEYLESS_LIMIT_REACHED","detail":${'['.repeat(2000)}${']'.repeat(
      2000,
    )}}`;
    const fetch: typeof globalThis.fetch = async () =>
      new Response(deepPayload, {
        status: 429,
        headers: { 'content-type': 'application/json' },
      });

    const client = new ContextDev({ apiKey: '', maxRetries: 2, fetch });
    await expect(client.web.scrape({ url: 'https://example.com' })).rejects.toThrow(
      ContextDev.RateLimitError,
    );
  });
});
