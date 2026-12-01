const paragraph = (key, text, style = 'normal') => ({ _type: 'block', _key: key, style, markDefs: [], children: [{ _type: 'span', _key: `${key}-text`, marks: [], text }] });
export const fixturePosts = [
  {
    _id: 'test-article', _type: 'post', title: 'Making developer tools easier to trust', slug: { current: 'testing-a-developer-tool' },
    excerpt: 'Test fixture — a sample article used only to check the reading layout, code blocks, and draft preview.', publishedAt: '2026-10-29T00:00:00Z', tags: ['Developer tools', 'Engineering'],
    body: [
      paragraph('intro', 'This is test content, not a published article. A useful developer tool should make its decisions understandable. The reader should be able to follow the reasoning, inspect an example, and decide whether it applies to their own work.'),
      paragraph('problem', 'Start with the failure', 'h2'),
      paragraph('p1', 'A good diagnostic describes what went wrong, where it happened, and what to do next. Here is a small example of a command that reports a configuration issue before deployment.'),
      { _type: 'code', _key: 'code', language: 'typescript', filename: 'validate.ts', code: 'type Result = { valid: boolean; message: string };\n\nexport function validatePort(port: number): Result {\n  return {\n    valid: port > 0 && port < 65536,\n    message: "Choose a port between 1 and 65535",\n  };\n}' },
      paragraph('tradeoff', 'Make the tradeoff explicit', 'h2'),
      paragraph('p2', 'Static checks cannot know everything about a running system. They can still catch common mistakes early, as long as the output clearly distinguishes an error from a warning.'),
      { _type: 'callout', _key: 'note', title: 'A useful constraint', text: 'Treat warnings as evidence to investigate, rather than proof that a deployment will fail.' },
      paragraph('next', 'What to test next', 'h2'),
      paragraph('p3', 'Test the unhappy path, test with incomplete inputs, and make sure the output remains readable in a narrow terminal. Reliability includes the experience of recovering from mistakes.'),
    ],
  },
  { _id: 'test-second', _type: 'post', title: 'A smaller loop for AI experiments', slug: { current: 'testing-an-ai-workflow' }, excerpt: 'Test fixture — checking how a second article appears in the index and related reading.', publishedAt: '2026-10-28T00:00:00Z', tags: ['AI systems'], body: [paragraph('intro', 'This is another test fixture. It is never loaded by the production application.')] },
];
