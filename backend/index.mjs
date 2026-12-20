import { createHttpService } from './http.mjs';
import { createCloudJournal } from './oss-store.mjs';

function errorResponse(statusCode,error) {
  return {statusCode,headers:{'Cache-Control':'no-store','Content-Type':'application/json;charset=utf-8',Vary:'Origin'},body:JSON.stringify({error}),isBase64Encoded:false};
}
function forFcGateway(response) {
  // FC adds CORS headers itself; custom-domain responses append handler headers.
  // Keep origin validation in the service, and let the gateway emit one value.
  return {...response,headers:Object.fromEntries(Object.entries(response.headers).filter(([name])=>!name.toLowerCase().startsWith('access-control-')))};
}
function decodeEvent(event) {
  const value=Buffer.isBuffer(event) || typeof event==='string' ? JSON.parse(event.toString()) : event;
  if(!value || typeof value !== 'object' || Array.isArray(value) || typeof value.rawPath !== 'string' || typeof value.requestContext?.http?.method !== 'string') throw new Error('Invalid HTTP event');
  let body=value.body ?? '';
  if(typeof body !== 'string') throw new Error('Invalid event body');
  if(value.isBase64Encoded) {
    if(!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(body)) throw new Error('Invalid base64 body');
    body=Buffer.from(body,'base64').toString('utf8');
  }
  return {method:value.requestContext.http.method,path:value.rawPath,headers:value.headers || {},body,queryParameters:value.queryParameters || {}};
}

export function createFcHandler(journal, options={}) {
  const service=createHttpService(journal,options);
  return async function invoke(event) {
    let request;
    try { request=decodeEvent(event); }
    catch { return errorResponse(400,'Invalid HTTP event'); }
    return forFcGateway(await service(request));
  };
}

export async function handler(event,context) {
  let request;
  try { request=decodeEvent(event); }
  catch { return errorResponse(400,'Invalid HTTP event'); }
  try {
    const journal=createCloudJournal(context);
    const options=process.env.BOARD_ALLOWED_ORIGINS ? {allowedOrigins:process.env.BOARD_ALLOWED_ORIGINS.split(',').map(x=>x.trim()).filter(Boolean)} : {};
    return forFcGateway(await createHttpService(journal,options)(request));
  } catch { return errorResponse(503,'Persistence unavailable'); }
}
