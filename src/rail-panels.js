import * as THREE from 'three';

// Small bevelled metal parts with baked edge highlights. Each complete set
// shares one geometry and material, even on a multi-car train.
const finish=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false,side:THREE.DoubleSide});
export function railPanels(){
  const vertices=[],colors=[];
  function quad(a,b,c,d,tint){
    for(const v of [a,b,c,a,c,d]){
      vertices.push(...v);colors.push(tint.r,tint.g,tint.b);
    }
  }
  function plate(color,x,y,z,width,height,depth,cut=0,angle=0){
    const a=width/2,b=height/2,k=Math.min(cut,a,b);
    const points=k?[
      [-a+k,-b],[a-k,-b],[a,-b+k],[a,b-k],[a-k,b],[-a+k,b],[-a,b-k],[-a,-b+k]
    ]:[[-a,-b],[a,-b],[a,b],[-a,b]];
    const cos=Math.cos(angle),sin=Math.sin(angle);
    const ring=offset=>points.map(([u,v])=>[x+u*cos-v*sin,y+u*sin+v*cos,z+offset]);
    const front=ring(depth/2),back=ring(-depth/2);
    const tint=new THREE.Color(color);
    for(let i=0;i<points.length;i++){
      const j=(i+1)%points.length;
      const dy=front[j][0]-front[i][0];
      quad(front[i],back[i],back[j],front[j],tint.clone().multiplyScalar(dy<0?.78:.32));
    }
    // Triangle fans work for these convex panel faces.
    for(let i=1;i<points.length-1;i++){
      for(const v of [front[0],front[i],front[i+1],back[0],back[i+1],back[i]]){
        vertices.push(...v);colors.push(tint.r,tint.g,tint.b);
      }
    }
  }
  function mesh(name){
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    const part=new THREE.Mesh(geo,finish);
    part.name=name;
    return part;
  }
  return {plate,mesh};
}

const signals=new Map();
export function trackSignal(type){
  if(signals.has(type))return signals.get(type).clone();
  const low=type==='barrier',dir=low?1:-1;
  const y=low?.665:2.505;
  const edge=low?'#ffae21':'#ff437e',core=low?'#ffef83':'#ffb5de';
  const steel='#4e6589',ink='#0b132b';
  const {plate,mesh}=railPanels();
  for(const s of [-1,1]){
    const h=low?.58:2.64;
    plate(ink,.91*s,h/2,0,.16,h,.23,.038);
    plate(steel,.91*s,h/2,.135,.11,h,.055,.026);
    plate(edge,.91*s,h/2,.173,.04,h-.1,.025);
    plate('#233250',.91*s,.11,0,.25,.22,.54,.045);
    plate(core,.91*s,.14,.279,.20,.046,.018);
  }
  // The wide housing ends precisely at the collision edge. Amber always
  // points above a low hurdle; pink always points below a raised scanner.
  plate('#10192f',0,y,0,2.06,.97,.29,.16);
  plate(steel,0,y,.15,2,.91,.04,.135);
  plate(ink,0,y,.185,1.91,.82,.045,.12);
  for(const s of [-1,1]){
    plate(edge,0,y+.426*s,.223,1.64,.048,.032,.014);
    plate(core,0,y+.429*s,.245,.93,.028,.015);
    plate(edge,.966*s,y,.189,.064,.55,.034,.025);
    // Recessed hazard slashes flank the arrow without using text.
    for(let i=0;i<3;i++){
      plate(i===1?core:edge,s*(.563+i*.14),y,.225,.081,.46,.026,.018,s*dir*.32);
    }
    for(let i=0;i<2;i++){
      const cy=y+dir*(.15-i*.28);
      plate(edge,s*.195,cy,.25,.496,.182,.03,.02,-s*dir*.5);
      plate(i===0?'#ffffff':core,s*.195,cy,.281,.476,.119,.028,.014,-s*dir*.5);
    }
  }
  const signal=mesh(low?'jump-up':'slide-down');
  signal.castShadow=true;
  signals.set(type,signal);
  return signal.clone();
}
