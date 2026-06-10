const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

async function askLLM(question, documentText) {
  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `You are a helpful assistant. Answer the user's question using only the document below.
If the answer isn't in the document, say so clearly.

<document>
${documentText}
</document>

Question: ${question}`
      }
    ]
  });

  return message.content[0].text;
}

module.exports = { askLLM };