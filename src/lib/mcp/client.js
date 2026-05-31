import { logger } from '../logger.js';

const BASE_URL = process.env.SWIGGY_MCP_BASE_URL;

export class McpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'McpError';
    this.status = status;
  }
}

export async function mcpCall(accessToken, tool, params, server = 'food') {
  const url = `${BASE_URL}/${server}`;
  logger.info('mcp', `-> ${tool}`, { params });
  const start = Date.now();
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Accept': 'application/json, text/event-stream',
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ tool, params }),
  });
  const ms = Date.now() - start;

  if (res.status === 401) {
    logger.error('mcp', `<- ${tool} 401 UNAUTHENTICATED`, { ms });
    throw new McpError(401, 'UNAUTHENTICATED');
  }
  if (res.status === 429) {
    const retry = res.headers.get('Retry-After') ?? '5';
    logger.warn('mcp', `<- ${tool} 429 rate limited`, { retry, ms });
    throw new McpError(429, `Rate limited. Retry after ${retry}s`);
  }
  if (!res.ok) {
    logger.error('mcp', `<- ${tool} ${res.status}`, { statusText: res.statusText, ms });
    throw new McpError(res.status, `MCP '${tool}' failed: ${res.statusText}`);
  }

  const json = await res.json();
  if (!json.success) {
    logger.error('mcp', `<- ${tool} success:false`, { error: json.error, ms });
    throw new McpError(200, json.error?.message ?? `MCP '${tool}' returned success:false`);
  }

  logger.info('mcp', `<- ${tool} OK`, { ms });
  return json.data;
}

export async function mcpBatch(calls, batchSize = 5) {
  const results = [];
  for (let i = 0; i < calls.length; i += batchSize) {
    results.push(
      ...await Promise.allSettled(calls.slice(i, i + batchSize).map(fn => fn()))
    );
  }
  return results;
}
