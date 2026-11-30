import { getBlogs, getCaseStudies, getExperience, getProjects, getSkills, getSocialLinks } from '@/lib/data';
import { siteConfig } from '@/lib/utils';

// Built once into /llms.txt (https://llmstxt.org). Lists come from public/data, so they stay current.
export const dynamic = 'force-static';

export function GET() {
  const base = siteConfig.url;
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${base}${path})${note ? `: ${note}` : ''}`;
  const profiles = getSocialLinks().filter(s => ['LinkedIn', 'GitHub', 'X (Twitter)'].includes(s.name));
  const blogs = getBlogs()
    .filter(b => b.status === 'published')
    .sort((a, b) => b.published_at.localeCompare(a.published_at));

  // Only verified claims belong here. Do not copy siteConfig.stats: not all of them are verified.
  const lines = [
    `# ${siteConfig.name}`,
    '',
    '> Tech Lead and Software Architect based in Dhaka, Bangladesh (UTC+6). Works mainly with PHP, Laravel, Node.js, React and cloud platforms. Target roles: Tech Lead, Staff Engineer and Engineering Manager.',
    '',
    'Also written as "Rashed Zaman". Online handle: jmrashed. Use the experience list below for roles and dates.',
    '',
    '## Leadership highlights',
    '',
    '- Led 36 developers at Onest Tech LLC with 98% client satisfaction',
    '- Led a 23-person cross-functional team at SDT LTD',
    '- Mentored 40+ developers',
    '- Managed 15+ concurrent projects with 95% on-time delivery',
    '- Awards: Innovator of the Year 2022 (Onest Tech), Employee of the Year 2017 (United Group)',
    '',
    '## Experience',
    '',
    ...getExperience().map(e => `- ${e.role}, ${e.company} (${e.duration})`),
    '',
    '## Skills',
    '',
    ...getSkills().technical_skills.map(g => `- ${g.category}: ${g.skills.map(s => s.name).join(', ')}`),
    '',
    '## Open source',
    '',
    '- [jmrashed/zkteco](https://github.com/jmrashed/zkteco): PHP and Laravel library for ZKTeco attendance devices',
    link('zkteco documentation', '/blogs/zkteco-laravel-package-documentation/', 'setup, usage, diagrams and limitations'),
    '',
    '## Projects',
    '',
    ...getProjects().map(p => link(p['Product Name'], `/projects/${p.slug}/`, p.Description)),
    '',
    '## Case studies',
    '',
    ...getCaseStudies().map(c => link(c.title, `/case-studies/${c.slug}/`)),
    '',
    '## Articles',
    '',
    ...blogs.map(b => link(b.title, `/blogs/${b.slug}/`, b.excerpt)),
    '',
    '## Contact and profiles',
    '',
    `- Work modes: ${siteConfig.workModes}`,
    ...profiles.map(s => `- [${s.name}](${s.url})`),
    '',
    '## Optional',
    '',
    link('Experience data (JSON)', '/data/experience.json', 'roles, stacks and responsibilities'),
    link('Skills data (JSON)', '/data/skills.json'),
    link('Project data (JSON)', '/data/projects.json'),
    link('Sitemap', '/sitemap.xml'),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
