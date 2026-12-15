import assert from 'node:assert/strict';
import test from 'node:test';
import { renderCoast, weeklyActivity } from './coast.mjs';

function week(...counts) {
  return { contributionDays: counts.map(contributionCount => ({ contributionCount })) };
}

function calendar() {
  const weeks = Array.from({ length: 53 }, () => week(0, 0, 0, 0, 0, 0, 0));
  return { data: { user: { contributionsCollection: { contributionCalendar: { weeks } } } } };
}

test('counts active days once each and preserves partial first and last weeks', async () => {
  const data = calendar();
  const { weeks } = data.data.user.contributionsCollection.contributionCalendar;
  weeks[0] = week(0, 18);
  weeks[1] = week(1, 2, 3, 4, 5, 6, 7);
  weeks[52] = week(5, 0, 3);
  const counts = await weeklyActivity('fixture', async (url, options) => {
    assert.equal(url, 'https://api.github.com/graphql');
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'error');
    assert.match(JSON.parse(options.body).query, /contributionCount/);
    return Response.json(data);
  });
  assert.deepEqual(counts, [1, 7, ...Array(50).fill(0), 2]);
  const svg = renderCoast(counts);
  assert.match(svg, /10 active days/);
  assert.equal(svg.match(/width="10" height="63" class="accent"/g).length, 1);
  assert.match(svg, /52 weeks ago/);
});

test('handles empty activity, singular days and different calendar lengths', () => {
  for (const length of [52, 53, 54]) {
    const counts = Array(length).fill(0);
    const empty = renderCoast(counts);
    assert.match(empty, /0 active days/);
    assert.equal(empty.match(/width="10" height="2"/g).length, length);
    counts[length - 1] = 1;
    assert.match(renderCoast(counts), /1 active day<\/text>/);
  }
});

test('rejects missing credentials, rate limits, timeouts and partial GraphQL errors', async () => {
  await assert.rejects(weeklyActivity('', () => assert.fail('unexpected request')), /token/);
  await assert.rejects(weeklyActivity('fixture', () => new Response(null, { status: 403 })), /403/);
  await assert.rejects(weeklyActivity('fixture', () => { throw new Error('timeout'); }), /timeout/);
  for (const data of [null, { data: { user: null } }, { ...calendar(), errors: [{}] }]) {
    await assert.rejects(weeklyActivity('fixture', () => Response.json(data)), /calendar/);
  }
});

test('rejects invalid counts and incomplete interior weeks', async () => {
  for (const value of [null, week(), week(1), week(0, 0, 0, 0, 0, 0, 0, 1),
    ...[-1, 1.5, null, '<script/>'].map(count => week(0, 0, 0, 0, 0, 0, count))]) {
    const data = calendar();
    data.data.user.contributionsCollection.contributionCalendar.weeks[2] = value;
    await assert.rejects(weeklyActivity('fixture', () => Response.json(data)), /Invalid/);
  }
  assert.throws(() => renderCoast([]));
  assert.throws(() => renderCoast(Array(53).fill(8)));
});
