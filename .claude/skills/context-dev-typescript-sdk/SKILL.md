---
name: context-dev-typescript-sdk
description: "TypeScript SDK for context.dev API. Use when writing TypeScript code that calls context.dev API with the context.dev package: installing it, constructing and authenticating the client, and calling API operations."
---

# context.dev TypeScript SDK

Generated TypeScript client for context.dev API, published as `context.dev`. Use the generated client instead of hand-writing HTTP requests.

## Install

```sh
npm install context.dev
```

## Client setup and authentication

```ts
import ContextDev from 'context.dev';

const client = new ContextDev({
  apiKey: process.env['CONTEXT_DEV_API_KEY'], // defaults to the CONTEXT_DEV_API_KEY env var
});
```

Provide credentials using the options below. Environment variables are read automatically when the target runtime supports them:

- `apiKey` (env: `CONTEXT_DEV_API_KEY`) — Send your API key as `Authorization: Bearer <API_KEY>`. Keys have full access unless restricted to specific permissions.

## Calling operations

```ts
import ContextDev from 'context.dev';

const client = new ContextDev({
  apiKey: process.env['CONTEXT_DEV_API_KEY'], // defaults to the CONTEXT_DEV_API_KEY env var
});

const page = await client.web.scrape({
  url: 'https://example.com',
  formats: {
    markdown: true,
    html: true,
  },
});

console.log(page);
```

Method names, parameter shapes, and response types are generated from the API description — do not guess them. Look up the exact call signature in [api.md](../../../api.md) before writing a call.

## Error handling

Non-success responses throw generated API errors. Error objects expose status, headers, response body, and request metadata where the target runtime supports it.

```ts
import { APIError } from 'context.dev';

try {
  const page = await client.web.scrape({
    url: 'https://example.com',
    formats: {
      markdown: true,
      html: true,
    },
  });
} catch (err) {
  if (err instanceof APIError) {
    console.log(err.status, err.name, err.headers);
  }
  throw err;
}
```

## Requirements

- Node.js 20+, a modern browser, or any runtime with `fetch` support
- TypeScript 5.8+ for type checking, with `moduleResolution` set to `node16` or `nodenext` (from CommonJS or ES modules) or `bundler`

## Reference files

- [README.md](../../../README.md) — full feature tour: client options, request options, retries and timeouts, raw responses, undocumented requests, logging.
- [api.md](../../../api.md) — complete catalogue of every operation with request and response types.
