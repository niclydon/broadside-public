import assert from 'node:assert/strict';
import test from 'node:test';
import { callOpusWithTool, DRAFTING_MODEL } from '../src/lib/llm/anthropic';

test('Anthropic requests omit removed sampling options and preserve structured tool output', async (t) => {
  const previousKey = process.env.ANTHROPIC_API_KEY;
  const previousTracingKey = process.env.LANGFUSE_SECRET_KEY;
  process.env.ANTHROPIC_API_KEY = 'test-only';
  delete process.env.LANGFUSE_SECRET_KEY;
  const requests: Record<string, unknown>[] = [];
  const schema = { type: 'object', properties: { title: { type: 'string' } } };
  const usage = {
    input_tokens: 10,
    output_tokens: 5,
    cache_creation_input_tokens: 2,
    cache_read_input_tokens: 3,
  };

  t.mock.method(globalThis, 'fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    assert.equal(request.url, 'https://api.anthropic.com/v1/messages');
    requests.push(await request.json());
    return Response.json({
      id: 'msg_fixture', type: 'message', role: 'assistant', model: DRAFTING_MODEL,
      content: [{ type: 'tool_use', id: 'tool_fixture', name: 'emit_draft', input: { title: 'Fixture' } }],
      stop_reason: 'tool_use', stop_sequence: null, usage,
    });
  });

  try {
    const result = await callOpusWithTool<{ title: string }>({
      systemPrompt: 'Fixture system', userMessage: 'Fixture user',
      toolName: 'emit_draft', toolInputSchema: schema, maxTokens: 128,
    });

    assert.equal(requests.length, 1);
    assert.deepEqual(requests[0], {
      model: DRAFTING_MODEL, max_tokens: 128,
      system: [{ type: 'text', text: 'Fixture system', cache_control: { type: 'ephemeral' } }],
      messages: [{ role: 'user', content: 'Fixture user' }],
      tools: [{ name: 'emit_draft', description: 'Emit structured output for emit_draft.', input_schema: schema }],
      tool_choice: { type: 'tool', name: 'emit_draft' },
    });
    assert.deepEqual(result.parsed, { title: 'Fixture' });
    assert.equal(result.stop_reason, 'tool_use');
    assert.deepEqual(result.usage, usage);
    assert.ok(result.cost_usd > 0);
  } finally {
    if (previousKey === undefined) delete process.env.ANTHROPIC_API_KEY;
    else process.env.ANTHROPIC_API_KEY = previousKey;
    if (previousTracingKey === undefined) delete process.env.LANGFUSE_SECRET_KEY;
    else process.env.LANGFUSE_SECRET_KEY = previousTracingKey;
  }
});
