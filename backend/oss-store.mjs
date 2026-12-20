import OSS from 'ali-oss';

export function createOssJournal(client, key='events.ndjson') {
  return {
    async readSnapshot() {
      try {
        // Position and data come from the SAME immutable-prefix GET snapshot.
        // A separate HEAD followed by GET would allow mismatched positions.
        const result=await client.get(key);
        const bytes=Buffer.from(result.content);
        return {position:bytes.length,text:bytes.toString('utf8')};
      } catch(error) {
        if(error.code === 'NoSuchKey') return {position:0,text:''};
        throw error;
      }
    },
    async append(position,line) {
      try {
        await client.append(key,Buffer.from(line,'utf8'),{
          position:String(position),mime:'application/x-ndjson',
          headers:position===0 ? {'x-oss-object-acl':'private'} : {}
        });
        return true;
      } catch(error) {
        if(error.status === 409 && error.code === 'PositionNotEqualToLength') return false;
        throw error;
      }
    }
  };
}

export function createCloudJournal(context, env=process.env) {
  const credentials=context?.credentials;
  if(!env.BOARD_BUCKET || !credentials?.accessKeyId || !credentials.accessKeySecret || !credentials.securityToken) throw new Error('Missing cloud configuration');
  const region=env.BOARD_REGION || 'oss-cn-hongkong';
  const client=new OSS({
    bucket:env.BOARD_BUCKET,region,
    endpoint:env.BOARD_ENDPOINT || `https://${region}-internal.aliyuncs.com`,
    secure:true,internal:true,authorizationV4:true,
    accessKeyId:credentials.accessKeyId,
    accessKeySecret:credentials.accessKeySecret,
    stsToken:credentials.securityToken,
    // A fresh client is created for each FC invocation, using that invocation's
    // credentials. No warm-instance credential is cached across invocations.
    refreshSTSTokenInterval:240000,
    timeout:15000,retryMax:0
  });
  return createOssJournal(client,env.BOARD_KEY || 'events.ndjson');
}
