import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const query = `query ProfileCalendar {
  user(login: "MohamedRF") {
    contributionsCollection {
      contributionCalendar {
        weeks { contributionDays { contributionCount } }
      }
    }
  }
}`;

export async function weeklyActivity(token, request = fetch) {
  if (!token) throw new Error('GitHub Actions token is required');
  const response = await request('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('Contribution calendar returned HTTP ' + response.status);
  const result = await response.json();
  const weeks = result?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (result?.errors?.length || !Array.isArray(weeks) || weeks.length < 52 || weeks.length > 54) {
    throw new Error('Incomplete contribution calendar');
  }

  // The calendar can start and end partway through a week.
  return weeks.map((week, index) => {
    const days = week?.contributionDays;
    const edge = index === 0 || index === weeks.length - 1;
    if (!Array.isArray(days) || days.length < (edge ? 1 : 7) || days.length > 7) {
      throw new Error('Invalid contribution week');
    }
    return days.filter(day => {
      const count = day?.contributionCount;
      if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid daily contribution count');
      return count > 0;
    }).length;
  });
}

export function renderCoast(weeks) {
  if (!Array.isArray(weeks) || weeks.length < 52 || weeks.length > 54 ||
      !weeks.every(days => Number.isInteger(days) && days >= 0 && days <= 7)) {
    throw new Error('Expected weekly totals of zero to seven active days');
  }
  const total = weeks.reduce((sum, days) => sum + days, 0);
  const label = total + (total === 1 ? ' active day' : ' active days');
  const bars = weeks.map((days, index) => {
    const x = (26 + index * 819 / (weeks.length - 1)).toFixed(2);
    const height = Math.max(2, days * 9);
    const color = days === 7 ? 'class="accent"' : `opacity="${days ? (0.22 + days * 0.11).toFixed(2) : '0.25'}"`;
    return `    <rect x="${x}" y="${155 - height}" width="10" height="${height}" ${color}/>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" id="still" width="880" height="200" viewBox="0 0 880 200">
  <title>${label} over ${weeks.length} calendar weeks</title>
  <desc>Weekly active days from oldest to newest. ${weeks.join(', ')}. Terracotta bars mark seven active days.</desc>
  <style>
    svg { color: #302d27 }
    .paper { fill: #f4eedf }
    .accent { fill: #bd4528 }
    @media (prefers-color-scheme: dark) {
      svg { color: #efe4ce }
      .paper { fill: #201f1d }
      .accent { fill: #ff9868 }
    }
    @media (prefers-reduced-motion: no-preference) {
      svg:not(:target) .boat { animation: sail 10s ease-in-out infinite alternate }
      @keyframes sail {
        from { transform: translate(-90px, 0) }
        45% { transform: translate(-49px, -2px) }
        to { transform: translate(0, 0) }
      }
    }
  </style>
  <rect class="paper" width="880" height="200" rx="5"/>
  <g fill="currentColor" font-family="Arial,sans-serif">
    <text x="25" y="44" font-family="Georgia,serif" font-size="34">${label}</text>
    <text x="26" y="70" font-size="19">Days with contributions per week</text>
    <circle class="accent" cx="800" cy="57" r="35"/>
    <path class="paper" d="M762 66h77v27h-77z"/>
    <path d="M757 66h86m-73 5h42m3 0h30m-62 5h39m-53 0h10m13 6h11" fill="none" stroke="currentColor"/>
    <path class="boat" d="M692 66h52l-8 5h-36zm26-4V26l21 36zm-4 0V37l-16 25z"/>
    <path d="M524 40q7-2 12 3 6-8 15-6-10 2-15 10-4-5-12-7m35-14q4-1 8 3 4-6 10-5-7 2-10 8-3-5-8-6"/>
    <path d="M25 155h830" stroke="currentColor" opacity=".55"/>
${bars.join('\n')}
    <g font-size="18">
      <text x="25" y="184">${weeks.length - 1} weeks ago</text>
      <text x="855" y="184" text-anchor="end">This week</text>
      <rect x="381" y="172" width="10" height="10" class="accent"/>
      <text x="400" y="184">All 7 days</text>
    </g>
  </g>
</svg>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const weeks = await weeklyActivity(process.env.GITHUB_TOKEN);
  await writeFile('dist/chennai-coast.svg', renderCoast(weeks));
}
