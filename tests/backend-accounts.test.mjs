import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createFileJournal } from '../backend/file-store.mjs';
import { createHttpService } from '../backend/http.mjs';
import {walletFor} from '../shared/character-shop.mjs';

test('character purchases charge the server price once and leave lifetime records intact',async t=>{
  const open=await openJournal(t),request=open();
  const {body:{profile}}=await request('POST','/api/accounts/register',{nickname:'选角玩家'});
  const path='/api/accounts/'+profile.id;
  const unlock=character=>open()('POST',path+'/unlock',{character,amount:0});
  assert.equal((await unlock('classic')).status,409);
  assert.equal((await unlock('maid')).status,409);
  const run={runId:randomUUID(),distance:6042,rice:103,tokens:2001};
  const {body:{scores}}=await request('POST',path+'/runs',run);
  await Promise.all([unlock('classic'),unlock('classic'),unlock('maid')]);
  const {body}=await open()('POST','/api/accounts/login',{nickname:profile.nickname});
  assert.deepEqual(body.scores,scores);
  assert.equal(body.purchases.length,2);
  const wallet=walletFor(body.scores,body.purchases);
  assert.equal(wallet.tokens,1);
  assert.equal(wallet.rice,3);
  assert.deepEqual(wallet.owned,new Set(['xiaofeiyu','classic','maid']));
});

async function openJournal(t) {
  const dir = await mkdtemp(join(tmpdir(), 'whale-accounts-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return () => {
    const service = createHttpService(createFileJournal(join(dir, 'events.ndjson')));
    return async (method, path, body, headers) => {
      const response = await service({ method, path, headers, body: body === undefined ? '' : JSON.stringify(body) });
      return { status: response.statusCode, body: JSON.parse(response.body) };
    };
  };
}

test('concurrent registrations reserve one normalized nickname', async t => {
  const open = await openJournal(t);
  const first = open(), second = open();
  const results = await Promise.all([
    first('POST', '/api/accounts/register', { nickname: '  Café鲸鱼 ' }),
    second('POST', '/api/accounts/register', { nickname: 'CAFE\u0301鲸鱼' })
  ]);
  assert.deepEqual(results.map(result => result.status).sort(), [201, 409]);
  assert.deepEqual(results.find(result => result.status === 409).body, { error: '此昵称已占用' });
  const registered = results.find(result => result.status === 201).body;
  assert.deepEqual(registered.scores, { played: 0, maxDistance: 0, maxRice: 0, totalRice: 0, totalTokens: 0 });
  assert.deepEqual(await open()('POST', '/api/accounts/login', { nickname: ' café鲸鱼 ' }), { status: 200, body: registered });
  assert.equal((await first('POST', '/api/accounts/login', { nickname: '未知鲸鱼' })).status, 404);
  assert.equal((await first('POST', '/api/accounts/register', { nickname: '  ' })).status, 400);
});

test('two clients resume one account and retries count each completed run once', async t => {
  const open = await openJournal(t);
  const first = open(), second = open();
  const { status, body: { profile } } = await first('POST', '/api/accounts/register', { nickname: '跑步鲸鱼' });
  assert.equal(status, 201);
  const route = `/api/accounts/${profile.id}`;
  const run = { runId: randomUUID(), distance: 410, rice: 8, tokens: 3 };
  const otherRun = { runId: randomUUID(), distance: 210, rice: 9, tokens: 4 };
  const results = await Promise.all([
    first('POST', `${route}/runs`, run),
    second('POST', `${route}/runs`, run),
    first('POST', `${route}/runs`, otherRun)
  ]);
  assert.deepEqual(results.map(result => result.status), [200, 200, 200]);
  const expected = { status: 200, body: { profile, scores: { played: 2, maxDistance: 410, maxRice: 9, totalRice: 17, totalTokens: 7 } } };
  assert.deepEqual(await open()('GET', route), expected);
  assert.deepEqual(await second('POST', '/api/accounts/login', { nickname: '跑步鲸鱼' }), expected);
  assert.deepEqual(await second('POST', `${route}/runs`, { ...run, distance: 999 }), expected);
  assert.equal((await second('POST', `${route}/runs`, { ...run, runId: 'invalid' })).status, 400);
  assert.equal((await second('POST', `${route}/runs`, { ...run, tokens: -1 })).status, 400);
  assert.equal((await second('GET', `/api/accounts/${randomUUID()}`)).status, 404);
});

test('account and legacy scores coexist while populating separate rankings', async t => {
  const open = await openJournal(t);
  const call = open();
  const legacyId = randomUUID();
  const token = 'a'.repeat(64);
  const headers = { Authorization: `Bearer ${legacyId}.${token}` };
  const legacyScores = { played: 1, maxDistance: 99, maxRice: 50, totalRice: 50, totalTokens: 3 };
  assert.equal((await call('POST', '/api/profiles', { nickname: '旧榜鲸鱼' }, headers)).status, 200);
  assert.equal((await call('POST', '/api/scores', legacyScores, headers)).status, 200);
  const registered = await call('POST', '/api/accounts/register', { nickname: '旧榜鲸鱼' });
  assert.equal(registered.status, 201);
  const accountId = registered.body.profile.id;
  const run = { runId: randomUUID(), distance: 150, rice: Number.MAX_SAFE_INTEGER, tokens: Number.MAX_SAFE_INTEGER };
  assert.equal((await call('POST', `/api/accounts/${accountId}/runs`, run)).status, 200);
  const overflow = await call('POST', `/api/accounts/${accountId}/runs`, { ...run, runId: randomUUID() });
  assert.deepEqual(overflow.body.scores, { played: 2, maxDistance: 150, maxRice: Number.MAX_SAFE_INTEGER, totalRice: Number.MAX_SAFE_INTEGER, totalTokens: Number.MAX_SAFE_INTEGER });
  assert.equal((await call('GET', `/api/accounts/${legacyId}`)).status, 404);
  const accountProof = { Authorization: `Bearer ${accountId}.${token}` };
  assert.equal((await call('POST', '/api/profiles', { nickname: '修改账号' }, accountProof)).status, 401);
  assert.equal((await call('POST', '/api/scores', legacyScores, accountProof)).status, 401);
  assert.equal((await call('DELETE', '/api/profiles', undefined, accountProof)).status, 401);
  assert.deepEqual((await open()('GET', '/api/leaderboard?board=distance')).body.entries, [
    { rank: 1, playerId: legacyId, nickname: '旧榜鲸鱼', value: 99 }
  ]);
  assert.deepEqual((await open()('GET', '/api/accounts/leaderboard?board=rice')).body.entries, [
    { rank: 1, playerId: accountId, nickname: '旧榜鲸鱼', value: Number.MAX_SAFE_INTEGER }
  ]);
});
