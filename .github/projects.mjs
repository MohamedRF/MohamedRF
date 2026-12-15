import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const projects = ['ContextForge', 'DBMux', 'AssetNest', 'VLMux'];
const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

function timestamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value) ||
      !Number.isFinite(Date.parse(value))) {
    throw new Error('Invalid project activity date');
  }
  return Date.parse(value);
}

async function readProject(name, request) {
  const repo = 'MohamedRF/' + name;
  const url = 'https://api.github.com/repos/' + repo;
  const options = () => ({ signal: AbortSignal.timeout(10000), redirect: 'error' });
  const response = await request(url, options());
  if (!response.ok) throw new Error(repo + ' returned HTTP ' + response.status);
  const data = await response.json();
  if (data?.full_name !== repo || data.private !== false) {
    throw new Error('Unexpected public repository data for ' + repo);
  }
  const pushed = timestamp(data.pushed_at);
  const release = await request(url + '/releases/latest', options());
  if (release.status === 404) return { name, pushed };
  if (!release.ok) throw new Error(repo + ' releases returned HTTP ' + release.status);
  const info = await release.json();
  if (typeof info?.tag_name !== 'string' || !info.tag_name.trim()) {
    throw new Error('Invalid release metadata for ' + repo);
  }
  // Use the date for long or nonstandard tags. Never insert arbitrary markup into SVG.
  const label = /^[a-zA-Z0-9._+-]{1,9}$/.test(info.tag_name)
    ? info.tag_name
    : dateFormat.format(timestamp(info.published_at));
  return { name, pushed, label };
}

export async function projectActivity(request = fetch) {
  const rows = await Promise.all(projects.map(name => readProject(name, request)));
  rows.sort((a, b) => b.pushed - a.pushed);
  const hasReleases = rows.some(row => row.label);
  const pushX = hasReleases ? 282 : 464;
  const lines = rows.map(({ name, pushed, label }, i) => {
    const release = hasReleases ? `<tspan x="514">${label ?? '—'}</tspan>` : '';
    return `    <text x="24" y="${84 + i * 46}">${name}<tspan x="${pushX}">${dateFormat.format(pushed)}</tspan>${release}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 246">
  <title>Latest pushes to featured projects in UTC${hasReleases ? ' and latest releases' : ''}</title>
  <style>
    svg { color: #332e27 }
    .head { fill: #a13e25 }
    @media (prefers-color-scheme: dark) {
      svg { color: #f2eada }
      .head { fill: #e99875 }
    }
  </style>
  <path stroke="currentColor" opacity=".2" d="M12 50H748M12 96H748M12 142H748M12 188H748"/>
  <g font-family="Segoe UI,Arial,sans-serif" font-size="24" fill="currentColor">
    <text class="head" x="24" y="35" font-weight="600">Repository<tspan x="${pushX}">Last push (UTC)</tspan>${hasReleases ? '<tspan x="514">Latest release</tspan>' : ''}</text>
${lines.join('\n')}
  </g>
</svg>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await writeFile('dist/projects.svg', await projectActivity());
}
