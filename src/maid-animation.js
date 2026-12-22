import {Euler,Quaternion} from 'three';

const poses={
  idle:  {lean:0,   elbow:-.10,  tail:.09, frontFold:0},
  run:   {lean:.13, elbow:-.94,  tail:.30, frontFold:-.16},
  jump:  {lean:.14, elbow:-.72,  tail:.09, frontFold:-.26},
  fly:   {lean:0,   elbow:-.13,  tail:.04, frontFold:0},
  slide: {lean:.63, elbow:-1.05, tail:.56, frontFold:-.48}
};

// The exported deform joints use the same upright local axes as the game.
export function createMaidPose(bones){
  const joints=new Map(bones.map(bone=>[bone.name,bone]));
  const angles=new Euler(),target=new Quaternion();
  const locks=bones.filter(bone=>/^hair_.*_01(?:_[LR])?$/.test(bone.name));
  const skirt=bones.filter(bone=>/^skirt_.*_01(?:_[LR])?$/.test(bone.name));
  const sides=['L','R'].map((side,index)=>({
    sign:index===0?1:-1,
    shoulder:joints.get('DEF-upper_arm_'+side),
    elbow:joints.get('DEF-forearm_'+side),
    thigh:joints.get('DEF-thigh_'+side),
    knee:joints.get('DEF-shin_'+side),
    ankle:joints.get('DEF-foot_'+side)
  }));

  function update(time,mode,dt){
    const blend=1-Math.exp(-19*dt);
    const pose=poses[mode];
    const running=mode==='run',jumping=mode==='jump',sliding=mode==='slide';
    const stride=running?Math.sin(12*time):0;
    const sway=Math.sin(time*2.1);
    function turn(bone,x,y=0,z=0){
      target.setFromEuler(angles.set(x,y,z));
      bone.quaternion.slerp(target,blend);
    }
    const lean=mode==='idle' ? .01*sway : pose.lean;
    turn(joints.get('DEF-spine_002'),lean,.09*stride);
    turn(joints.get('DEF-spine_006'),mode==='fly'?-.49:-lean*.48,-.06*stride,.025*sway);
    for(const side of sides){
      const step=side.sign*stride;
      turn(side.elbow,pose.elbow);
      if(mode==='fly'){
        turn(side.shoulder,.06,0,.73*side.sign);
        turn(side.thigh,-.04+side.sign*sway*.025);
        turn(side.knee,.10);
        turn(side.ankle,.32);
      }else if(sliding){
        turn(side.shoulder,.32,0,-.095*side.sign);
        turn(side.thigh,-1.18);
        turn(side.knee,1.89);
        turn(side.ankle,-.53);
      }else if(jumping){
        turn(side.shoulder,.15,0,.48*side.sign);
        turn(side.thigh,-.65+side.sign*.14);
        turn(side.knee,1.20);
        turn(side.ankle,.17);
      }else{
        const lift=Math.max(0,step);
        const swing=running ? -.20 : -.095+.035*sway;
        turn(side.shoulder,step*.63,0,side.sign*swing);
        turn(side.thigh,-step*.35-lift*.14);
        turn(side.knee,running ? .14+lift*.22+Math.max(0,-step)*.58 : 0);
        turn(side.ankle,-.18*step);
      }
    }
    for(const [index,bone] of locks.entries()){
      const flutter=Math.sin(time*(running?10:2.2)+index*.58);
      turn(bone,(running ? .12 : 0)+flutter*.03,0,.027*sway);
    }
    const fold=pose.frontFold*(running?Math.abs(stride):1);
    for(const bone of skirt){
      const front=bone.name.includes('front');
      const back=bone.name.includes('back');
      turn(bone,(front?fold:0)+(running&&back ? .16 : 0)+.02*stride,0,.028*stride);
    }
    turn(joints.get('tail_01'),pose.tail,.09*sway,.10*sway);
    turn(joints.get('tail_03'),.08*Math.sin(time*3),0,.16*Math.sin(time*3.3));
  }
  function reset(){
    for(const bone of bones)bone.quaternion.identity();
    update(0,'idle',1);
  }
  reset();
  return {update,reset};
}
