// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import ContextDev from 'context.dev';

const client = new ContextDev({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource agent', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.agent.create({ task: 'Find Series A fintech startups founded in 2025.' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.agent.create({
      task: 'Find Series A fintech startups founded in 2025.',
      effort: 'fast',
      follow_up: { run_id: 'agent_210b9798eb53baa4e69d31c1071cf03d', action: 'answer' },
      inputs: ['stripe.com', 'linear.app'],
      max_credits: 1,
      output: {
        count: 515,
        entity: 'x',
        schema: {
          type: 'bar',
          properties: 'bar',
          required: 'bar',
        },
        type: 'auto',
      },
      policies: ['pol_3f9c2a7e5b8d4c1f9a6e0b2d7c4f8a1e'],
      tags: ['leads'],
      webhook: {
        url: 'https://example.com',
        retry: { delays_seconds: [10, 60, 300, 1800, 7200, 21600, 57600] },
      },
      'Idempotency-Key': 'Idempotency-Key',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.agent.retrieve('agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.agent.retrieve(
        'agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b',
        {
          cursor: '321',
          include_inputs: true,
          include_schema: true,
          limit: 1,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ContextDev.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.agent.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.agent.list(
        {
          cursor: 'agent_210b9798eb53baa4e69d31c1071cf03d',
          limit: 1,
          search: 'x',
          status: 'queued',
          tags: 'leads,fintech',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ContextDev.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('cancel', async () => {
    const responsePromise = client.agent.cancel('agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('events', async () => {
    const responsePromise = client.agent.api.events('agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('events: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.agent.api.events(
        'agent_4c9a2e7b5d1f4a8e9c3b7d2f6a1e8c4b',
        {
          cursor: '2f60513c9993a67c3ca1a8c1071cf03d',
          limit: 1,
          order: 'asc',
          stream: false,
          'Last-Event-ID': 'Last-Event-ID',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(ContextDev.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('preview: only required params', async () => {
    const responsePromise = client.agent.api.preview({
      task: 'Find Series A fintech startups founded in 2025.',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('preview: required and optional params', async () => {
    const response = await client.agent.api.preview({
      task: 'Find Series A fintech startups founded in 2025.',
      effort: 'fast',
      follow_up: { run_id: 'agent_210b9798eb53baa4e69d31c1071cf03d', action: 'answer' },
      inputs: ['stripe.com', 'linear.app'],
      max_credits: 1,
      output: {
        count: 515,
        entity: 'x',
        schema: {
          type: 'bar',
          properties: 'bar',
          required: 'bar',
        },
        type: 'auto',
      },
    });
  });
});
