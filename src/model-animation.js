import { Euler, Quaternion } from 'three';

export function createRigPose(bones) {
  const named=new Map(bones.map(b=>[b.name,b]));
  const rest=new Map(bones.map(b=>[b,b.quaternion.clone()]));
  const euler=new Euler(),target=new Quaternion();
  const hair=bones.filter(b=>b.name.startsWith('J_Sec_Hair1_'));
  const dress=bones.filter(b=>/^dress_0_\d+$/.test(b.name));
  function rotate(name,x=0,y=0,z=0,blend=1){
    const bone=typeof name==='string'?named.get(name):name;if(!bone)return;
    target.setFromEuler(euler.set(x,y,z,'XYZ')).premultiply(rest.get(bone));
    bone.quaternion.slerp(target,blend);
  }
  function update(time,mode='idle',dt=1/60){
    const blend=1-Math.exp(-18*dt),running=mode==='run',jump=mode==='jump',slide=mode==='slide';
    const pace=time*(running?12:2),swing=running?.65:0;
    rotate('上半身',slide?.52:running?.10:0,0,running?Math.sin(pace)*.025:0,blend);
    rotate('上半身2',slide?.22:0,0,0,blend);
    rotate('頭',0,0,Math.sin(time*1.6)*.016,blend);
    for(const [side,sign,phase] of [['左',-1,0],['右',1,Math.PI]]){
      const cycle=Math.sin(pace+phase);
      rotate(side+'腕',slide?-.65:jump?-.78:-cycle*swing*.75,0,sign*(jump?.65:.91),blend);
      rotate(side+'ひじ',jump?-.38:running?-.48:0,0,0,blend);
      rotate(side+'足D',slide?-.95:jump?-.38:cycle*swing,0,0,blend);
      rotate(side+'ひざD',slide?1.65:jump?.95:running?.18+Math.max(0,cycle)*.85:0,0,0,blend);
      rotate(side+'足首D',slide?-.45:jump?-.2:running?-.1-Math.max(0,cycle)*.25:0,0,0,blend);
    }
    hair.forEach((b,i)=>rotate(b,(running?.065:0)+Math.sin(pace*.6+i)*.032,0,Math.sin(pace*.45+i)*.02,blend));
    dress.forEach((b,i)=>rotate(b,Math.sin(pace+i*.37)*(running?.032:.012),0,Math.cos(pace+i*.37)*(running?.025:.008),blend));
    rotate('J_Opt_C_FoxTail1_01_1',Math.sin(pace*.6)*.045,Math.sin(pace*.55)*.07,0,blend);
  }
  function reset(){for(const b of bones)b.quaternion.copy(rest.get(b));update(0,'idle',10);}
  reset();
  return {update,reset};
}
