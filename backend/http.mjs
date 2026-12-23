import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { validateNickname } from '../shared/nickname.mjs';
import {PRICES,walletFor} from '../shared/character-shop.mjs';
import { nicknameKey, readState, scoresAfterRun, transact, validId, validRun, validScores, zeroScores, SCORE_FIELDS } from './journal.mjs';

export const DEFAULT_ORIGINS = [
  'https://deepseek-rice-run.xyz',
  'http://127.0.0.1:5173','http://localhost:5173',
  'http://127.0.0.1:5174','http://localhost:5174'
];
const AUTH = /^Bearer ([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})\.([0-9a-f]{64})$/;
class HttpError extends Error {
  constructor(statusCode,message) { super(message); this.statusCode=statusCode; }
}
function credentials(headers) {
  const match = AUTH.exec(headers.authorization || '');
  if (!match) throw new HttpError(401,'Invalid credential');
  return {playerId:match[1],tokenHash:createHash('sha256').update(match[2],'utf8').digest('hex')};
}
function authenticate(player, tokenHash, allowDeleted=false) {
  if (!player?.tokenHash || (!allowDeleted && player.deleted) || !timingSafeEqual(Buffer.from(player.tokenHash,'hex'),Buffer.from(tokenHash,'hex'))) throw new HttpError(401,'Invalid credential');
}
function jsonBody(body) {
  try {
    const value=JSON.parse(body);
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error();
    return value;
  } catch { throw new HttpError(400,'Invalid JSON body'); }
}
function positiveInteger(value, fallback) {
  if (value === undefined || value === null) return fallback;
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) throw new HttpError(400,'Invalid pagination');
  return Number(value);
}

function accountNickname(body) {
  const { nickname } = jsonBody(body);
  try { return validateNickname(nickname); }
  catch (error) { throw new HttpError(400, error.message); }
}

function findAccount(players, nickname) {
  const key = nicknameKey(nickname);
  for (const player of players.values()) {
    if (player.runIds && nicknameKey(player.nickname) === key) return player;
  }
}

function requiredAccount(players, playerId) {
  const player = players.get(playerId);
  if (!player?.runIds) throw new HttpError(404, '未找到此账号');
  return player;
}

function accountResult(account) {
  const { playerId, nickname } = account;
  const scores = Object.fromEntries(SCORE_FIELDS.map(key => [key, account[key]]));
  const result={profile:{id:playerId,nickname},scores};
  if(account.purchases?.length)result.purchases=account.purchases;
  return result;
}

export function createHttpService(journal, options={}) {
  const allowedOrigins=new Set(options.allowedOrigins || DEFAULT_ORIGINS);
  return async function handle(request) {
    let responseHeaders={'Cache-Control':'no-store','Content-Type':'application/json;charset=utf-8',Vary:'Origin'};
    const response=(statusCode,data) => ({statusCode,headers:responseHeaders,body:JSON.stringify(data),isBase64Encoded:false});
    try {
      const headers=Object.fromEntries(Object.entries(request.headers || {}).map(([key,value])=>[key.toLowerCase(),value]));
      const origin=headers.origin;
      if (origin !== undefined && !allowedOrigins.has(origin)) throw new HttpError(403,'Origin not allowed');
      if (origin) responseHeaders['Access-Control-Allow-Origin']=origin;
      const body=request.body ?? '';
      if (typeof body !== 'string') throw new HttpError(400,'Invalid body');
      if (Buffer.byteLength(body,'utf8') > 4096) throw new HttpError(413,'Request body too large');
      let url;
      try { url=new URL(request.path || '/', 'http://localhost'); }
      catch { throw new HttpError(400,'Invalid request path'); }
      const path=url.pathname.replace(/^\/api(?=\/|$)/,'') || '/';
      const method=(request.method || '').toUpperCase();
      if (method === 'OPTIONS') {
        responseHeaders={...responseHeaders,'Access-Control-Allow-Methods':'GET,POST,DELETE,OPTIONS','Access-Control-Allow-Headers':'Authorization,Content-Type'};
        return response(200,{ok:true});
      }
      if (method === 'GET' && path === '/health') {
        await readState(journal);
        return response(200,{ok:true,service:'whale-rice-rankings'});
      }
      if (method === 'POST' && path === '/accounts/register') {
        const nickname = accountNickname(body);
        const result = await transact(journal, players => {
          if (findAccount(players, nickname)) throw new HttpError(409, '此昵称已占用');
          let playerId = randomUUID();
          while (players.has(playerId)) playerId = randomUUID();
          return {
            event: { type: 'account', playerId, nickname },
            result: accountResult({ ...zeroScores(), playerId, nickname })
          };
        });
        return response(201, result);
      }
      if (method === 'POST' && path === '/accounts/login') {
        const nickname = accountNickname(body);
        const { players } = await readState(journal);
        const account = findAccount(players, nickname);
        if (!account) throw new HttpError(404, '未找到此昵称');
        return response(200, accountResult(account));
      }
      const accountRoute = /^\/accounts\/([^/]+)(\/runs|\/unlock)?$/.exec(path);
      if (accountRoute && validId(accountRoute[1])) {
        const [, playerId, action] = accountRoute;
        if (method === 'GET' && !action) {
          const { players } = await readState(journal);
          return response(200, accountResult(requiredAccount(players, playerId)));
        }
        if(method==='POST'&&action==='/unlock'){
          const {character}=jsonBody(body);
          if(typeof character!=='string'||!Object.hasOwn(PRICES,character))throw new HttpError(400,'角色不可购买');
          const result=await transact(journal,players=>{
            const account=requiredAccount(players,playerId);
            const wallet=walletFor(account,account.purchases);
            if(wallet.owned.has(character))return {event:null,result:accountResult(account)};
            const price=PRICES[character];
            const shortage=price.amount-wallet[price.currency];
            if(shortage>0)throw new HttpError(409,`还差 ${shortage}${price.currency==='rice'?' 盆白饭':' Token'}`);
            const purchase={character,...price};
            return {
              event:{type:'character-unlock',playerId,...purchase},
              result:accountResult({...account,purchases:[...(account.purchases??[]),purchase]})
            };
          });
          return response(200,result);
        }
        if (method === 'POST' && action==='/runs') {
          const { runId, distance, rice, tokens } = jsonBody(body);
          const run = { runId, distance, rice, tokens };
          if (!validRun(run)) throw new HttpError(400, '无效的游戏记录');
          const result = await transact(journal, players => {
            const account = requiredAccount(players, playerId);
            if (account.runIds.has(runId)) return { event: null, result: accountResult(account) };
            return {
              event: { type: 'run', playerId, ...run },
              result: accountResult({ ...account, ...scoresAfterRun(account, run) })
            };
          });
          return response(200, result);
        }
      }
      if (method === 'POST' && path === '/profiles') {
        const {playerId,tokenHash}=credentials(headers);
        let nickname;
        try { nickname=validateNickname(jsonBody(body).nickname); }
        catch(error) { if (error instanceof HttpError) throw error; throw new HttpError(400,'Invalid nickname'); }
        const result=await transact(journal,players => {
          const existing=players.get(playerId);
          if(existing) authenticate(existing,tokenHash);
          return {event:existing?.nickname === nickname ? null : {type:'profile',playerId,nickname,tokenHash},result:{playerId,nickname}};
        });
        return response(200,result);
      }
      if (method === 'POST' && path === '/scores') {
        const {playerId,tokenHash}=credentials(headers);
        const input=jsonBody(body);
        if (!validScores(input)) throw new HttpError(400,'Invalid score snapshot');
        const result=await transact(journal,players => {
          const player=players.get(playerId);
          authenticate(player,tokenHash);
          const scores=Object.fromEntries(SCORE_FIELDS.map(key=>[key,Math.max(player[key],input[key])]));
          const changed=SCORE_FIELDS.some(key=>scores[key] !== player[key]);
          return {event:changed ? {type:'score',playerId,scores} : null,result:{playerId,...scores}};
        });
        return response(200,result);
      }
      if (method === 'DELETE' && path === '/profiles') {
        const {playerId,tokenHash}=credentials(headers);
        await transact(journal,players => {
          const player=players.get(playerId);
          authenticate(player,tokenHash,true);
          return {event:player.deleted ? null : {type:'delete',playerId},result:null};
        });
        return response(200,{ok:true});
      }
      if (method === 'GET' && (path === '/leaderboard' || path === '/accounts/leaderboard')) {
        const query=Object.fromEntries(url.searchParams);
        Object.assign(query,request.queryParameters || {});
        const board=query.board;
        if (board !== 'distance' && board !== 'rice') throw new HttpError(400,'Invalid board');
        const page=positiveInteger(query.page,1);
        const pageSize=Math.min(positiveInteger(query.pageSize,50),100);
        const {players}=await readState(journal);
        const field=board === 'distance' ? 'maxDistance' : 'maxRice';
        const accountBoard = path === '/accounts/leaderboard';
        const ordered=[...players.values()].filter(p=>Boolean(p.runIds)===accountBoard && !p.deleted && p.played>0).sort((a,b)=>b[field]-a[field] || (a.playerId<b.playerId?-1:a.playerId>b.playerId?1:0));
        let rank=0;
        const entries=ordered.map((player,index)=> {
          if(index===0 || player[field] !== ordered[index-1][field]) rank=index+1;
          return {rank,playerId:player.playerId,nickname:player.nickname,value:player[field]};
        });
        const offset=(page-1)*pageSize;
        return response(200,{board,page,pageSize,total:entries.length,entries:entries.slice(offset,offset+pageSize)});
      }
      return response(404,{error:'Route not found'});
    } catch(error) {
      if(error instanceof HttpError) return response(error.statusCode,{error:error.message});
      return response(503,{error:'Persistence unavailable'});
    }
  };
}
