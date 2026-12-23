import { validateNickname } from '../shared/nickname.mjs';
import {validPurchase,walletFor} from '../shared/character-shop.mjs';

export const SCORE_FIELDS = ['played','maxDistance','maxRice','totalRice','totalTokens'];
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const HASH = /^[0-9a-f]{64}$/;
const RUN_FIELDS = ['distance','rice','tokens'];
const nonnegativeInteger = value => Number.isSafeInteger(value) && value >= 0;
const saturatedSum = (a, b) => Math.min(a + b, Number.MAX_SAFE_INTEGER);
export const validId = value => typeof value === 'string' && ID.test(value);
export const nicknameKey = nickname => nickname.toLowerCase();
export const zeroScores = () => Object.fromEntries(SCORE_FIELDS.map(key => [key,0]));
export function validScores(value) {
  return value && typeof value === 'object' && !Array.isArray(value) &&
    SCORE_FIELDS.every(key => nonnegativeInteger(value[key]));
}

export function validRun(run) {
  return validId(run.runId) && RUN_FIELDS.every(key => nonnegativeInteger(run[key]));
}

export function scoresAfterRun(account, run) {
  return {
    played: saturatedSum(account.played, 1),
    maxDistance: Math.max(account.maxDistance, run.distance),
    maxRice: Math.max(account.maxRice, run.rice),
    totalRice: saturatedSum(account.totalRice, run.rice),
    totalTokens: saturatedSum(account.totalTokens, run.tokens)
  };
}

export function foldEvents(text) {
  const players = new Map();
  if (!text) return players;
  if (!text.endsWith('\n')) throw new Error('Incomplete journal');
  const accountNicknames = new Set();
  for (const line of text.slice(0,-1).split('\n')) {
    const event = JSON.parse(line);
    if (!event || event.v !== 1 || !validId(event.playerId)) throw new Error('Invalid event');
    const player = players.get(event.playerId);
    if (event.type === 'profile') {
      if (!HASH.test(event.tokenHash) || validateNickname(event.nickname) !== event.nickname || player?.deleted || (player && player.tokenHash !== event.tokenHash)) throw new Error('Invalid profile event');
      players.set(event.playerId, {...(player || zeroScores()), playerId:event.playerId, nickname:event.nickname, tokenHash:event.tokenHash, deleted:false});
    } else if (event.type === 'score') {
      if (!player?.tokenHash || player.deleted || !validScores(event.scores)) throw new Error('Invalid score event');
      for (const key of SCORE_FIELDS) player[key] = Math.max(player[key], event.scores[key]);
    } else if (event.type === 'delete') {
      if (!player?.tokenHash) throw new Error('Invalid deletion');
      player.deleted = true;
    } else if (event.type === 'account') {
      const nickname = validateNickname(event.nickname);
      const key = nicknameKey(nickname);
      if (player || event.nickname !== nickname || accountNicknames.has(key)) throw new Error('Invalid account event');
      accountNicknames.add(key);
      players.set(event.playerId, { ...zeroScores(), playerId: event.playerId, nickname, runIds: new Set() });
    } else if (event.type === 'character-unlock') {
      if(!player?.runIds||!validPurchase(event))throw new Error('Invalid character unlock');
      const wallet=walletFor(player,player.purchases);
      const {character,currency,amount}=event;
      if(wallet.owned.has(character)||wallet[currency]<amount)throw new Error('Invalid purchase balance');
      (player.purchases??=[]).push({character,currency,amount});
    } else if (event.type === 'run') {
      if (!player?.runIds || !validRun(event) || player.runIds.has(event.runId)) throw new Error('Invalid run event');
      Object.assign(player, scoresAfterRun(player, event));
      player.runIds.add(event.runId);
    } else throw new Error('Unknown event');
  }
  return players;
}

export async function readState(journal) {
  const snapshot = await journal.readSnapshot();
  return {...snapshot, players:foldEvents(snapshot.text)};
}

export async function transact(journal, mutate) {
  // Never reuse a mutation calculated from a stale state after a CAS conflict.
  for (let attempt = 0; attempt < 64; attempt++) {
    const {position,players} = await readState(journal);
    const {event,result} = mutate(players);
    if (!event) return result;
    if (await journal.append(position, JSON.stringify({v:1,...event})+'\n')) return result;
    await new Promise(resolve => setTimeout(resolve, Math.min(attempt,10) + Math.floor(Math.random()*5)));
  }
  throw new Error('Journal busy');
}
