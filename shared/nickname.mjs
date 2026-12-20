export function validateNickname(value){
  if(typeof value!=='string')throw new TypeError('请输入昵称');
  const name=value.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,'').replace(/\s+/gu,' ').trim();
  if(!name)throw new RangeError('请输入昵称');
  if(Array.from(name).length>16)throw new RangeError('昵称最多 16 个字符');
  return name;
}
