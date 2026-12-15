import assert from 'node:assert/strict';
import test from 'node:test';
import { projectActivity } from './projects.mjs';

function repository(url) {
  return {
    full_name: url.split('/repos/')[1],
    private: false,
    pushed_at: url.endsWith('/DBMux') ? '2026-02-01T00:01:00Z' : '2026-01-31T23:59:00Z',
  };
}

function mockGitHub(url) {
  if (url.endsWith('/releases/latest')) return new Response(null, { status: 404 });
  return Response.json(repository(url));
}

test('sorts all public projects by push time in UTC and omits empty release column', async () => {
  const svg = await projectActivity(mockGitHub);
  assert.match(svg, /DBMux.*1 Feb 2026.*\n.*ContextForge.*31 Jan 2026.*\n.*AssetNest.*\n.*VLMux/);
  assert.doesNotMatch(svg, /Latest release/);
});

test('shows a latest release alongside projects with no releases', async () => {
  const svg = await projectActivity(url => url.endsWith('DBMux/releases/latest')
    ? Response.json({ tag_name: 'v2.0.0' }) : mockGitHub(url));
  assert.match(svg, /Latest release/);
  assert.match(svg, /DBMux.*v2\.0\.0/);
  assert.match(svg, /ContextForge.*—/);
});

test('uses a publication date instead of unsafe tag markup', async () => {
  const svg = await projectActivity(url => url.endsWith('DBMux/releases/latest')
    ? Response.json({ tag_name: '<script/>', published_at: '2026-01-20T00:00:00Z' })
    : mockGitHub(url));
  assert.match(svg, /20 Jan 2026/);
  assert.doesNotMatch(svg, /<script/);
});

for (const [reason, response] of [
  ['rate limit', () => new Response(null, { status: 429 })],
  ['timeout', () => { throw new Error('timeout'); }],
  ['missing fields', () => Response.json({})],
  ['private repository', url => Response.json({ ...repository(url), private: true })],
  ['wrong owner', url => Response.json({ ...repository(url), full_name: 'other/DBMux' })],
  ['invalid date', url => Response.json({ ...repository(url), pushed_at: null })],
  ['missing repository', () => new Response(null, { status: 404 })],
]) {
  test('rejects the whole snapshot on ' + reason, async () => {
    await assert.rejects(projectActivity(async url =>
      url.endsWith('/DBMux') ? response(url) : mockGitHub(url)
    ));
  });
}

test('rejects release service errors instead of treating them as missing releases', async () => {
  await assert.rejects(projectActivity(url => url.endsWith('/releases/latest')
    ? new Response(null, { status: 503 }) : mockGitHub(url)), /503/);
});
