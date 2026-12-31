import ContextDev from 'context.dev';

describe('Response request bodies', () => {
  const setup = (failures = 0) => {
    const sent: { body: string; contentType: string | null }[] = [];
    const client = new ContextDev({
      apiKey: 'My API Key',
      fetch: async (_url, init) => {
        sent.push({
          body: await new Response(init?.body).text(),
          contentType: new Headers(init?.headers).get('content-type'),
        });
        if (sent.length <= failures) {
          return new Response(undefined, { status: 429, headers: { 'Retry-After-Ms': '1' } });
        }
        return Response.json({ ok: true });
      },
    });
    return { client, sent };
  };
  const expected = { body: 'file contents', contentType: 'application/octet-stream' };

  test('parse.handle sends the contents of a Response', async () => {
    const { client, sent } = setup();
    await client.parse.handle(new Response('file contents'), {});
    expect(sent).toEqual([expected]);
  });

  test('the contents are sent again on retry', async () => {
    const { client, sent } = setup(1);
    await client.parse.handle(new Response('file contents'), {});
    expect(sent).toEqual([expected, expected]);
  });
});
