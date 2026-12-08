import { site } from '../config/site';

// Search and AI crawlers are all welcome: blocking them would defeat the goal of being found and quoted.
// Only the form endpoint is closed to crawling. Pages that should stay out of results use a noindex tag instead.
const bots = ['Googlebot', 'Bingbot', 'DuckDuckBot', 'Applebot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'Applebot-Extended'];

export const GET = () =>
  new Response(
    [
      ...bots.map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /api/\n`),
      'User-agent: *\nAllow: /\nDisallow: /api/\n',
      `Sitemap: ${site.url}/sitemap-index.xml`,
      `# Plain-text summary for AI assistants: ${site.url}/llms.txt`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
