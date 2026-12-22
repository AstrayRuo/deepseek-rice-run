import * as THREE from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';

const FLOOR_Y=.055;
const TILE=32;
export const REFLECTION_LAYER=1;

// Generate a seamless wetness and ripple map once. The long and short waves
// use different aspect ratios so a moving highlight breaks into fine streaks.
let wetMap;
function waterTexture(){
  if(wetMap)return wetMap;
  const w=256,h=512;
  let seed=8113;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  function noise(cols,rows){
    const lattice=Float32Array.from({length:cols*rows},rand);
    const smooth=t=>t*t*(3-2*t);
    return (x,y)=>{
      const u=x*cols/w,v=y*rows/h,i=Math.floor(u),j=Math.floor(v);
      const a=smooth(u-i),b=smooth(v-j),k=(i+1)%cols;
      const row=j*cols,next=(j+1)%rows*cols;
      return (1-b)*((1-a)*lattice[row+i]+a*lattice[row+k])+
        b*((1-a)*lattice[next+i]+a*lattice[next+k]);
    };
  }
  const pools=noise(5,11),patches=noise(13,27),dimples=noise(31,58);
  const ripples=noise(30,206),tremor=noise(80,360);
  const pixels=new Uint8Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const p=4*(w*y+x);
    pixels[p]=255*(.50*pools(x,y)+.29*patches(x,y)+.15*dimples(x,y)+.06*rand());
    pixels[p+1]=255*(.60*ripples(x,y)+.27*tremor(x,y)+.13*rand());
    pixels[p+2]=255*(.48*dimples(x,y)+.33*tremor(x,y)+.19*rand());
    pixels[p+3]=255*rand();
  }
  const data=new THREE.DataTexture(pixels,w,h);
  data.wrapS=data.wrapT=THREE.RepeatWrapping;
  data.magFilter=THREE.LinearFilter;data.minFilter=THREE.LinearMipmapLinearFilter;
  data.generateMipmaps=true;data.anisotropy=2;data.needsUpdate=true;
  return wetMap=data;
}

const wetVertex=`
  #include <project_vertex>
  vec4 localWet = vec4(transformed,1.);
  #ifdef USE_INSTANCING
    localWet = instanceMatrix * localWet;
  #endif
  vec3 wetWorld = (modelMatrix * localWet).xyz;
  trackPosition = wetWorld.xz;
  // The reflector's local Y axis is world -Z.
  projectedWet = mirrorMatrix * vec4(wetWorld.x,-wetWorld.z,0.,1.);
`;
const wetFragment=`
  vec2 coords = vec2(trackPosition.x / 13., (trackPosition.y - roadTravel) / 32.);
  vec4 water = texture2D(waterMap, coords);
  float puddle = smoothstep(.424,.56,water.r);
  float sheen = mix(.125,.85,puddle);
  float fade = 1. - smoothstep(29.,82.,vViewPosition.z);
  vec2 refUV = projectedWet.xy / projectedWet.w;
  float rough = mix(1.,.29,puddle);
  vec2 shift = vec2((water.b-.5)*.028,(water.g-.5)*.115) * rough;
  vec2 stepUV = vec2(.0008,.014) * rough;
  refUV += shift;
  vec3 lightWash = texture2D(streetMirror,refUV).rgb * .32;
  lightWash += (texture2D(streetMirror,refUV+stepUV).rgb + texture2D(streetMirror,refUV-stepUV).rgb)*.22;
  lightWash += (texture2D(streetMirror,refUV+2.4*stepUV).rgb + texture2D(streetMirror,refUV-2.4*stepUV).rgb)*.12;
  float strength = max(max(lightWash.r,lightWash.g),lightWash.b);
  float wet = sheen * fade * wetGain;
  vec3 reflected = lightWash * (1.1 + .52*smoothstep(.06,.52,strength));
  float scatter = .75 + .46*water.a;
  outgoingLight *= 1. - wet*.64;
  outgoingLight += reflected * wet * scatter;
  #include <opaque_fragment>
`;

// One shared, reduced-resolution reflection pass feeds all the track surfaces.
// Only the light sources and their surroundings are visible to this camera.
export function wetRailway(){
  const mirror=new Reflector(new THREE.PlaneGeometry(1,1),{
    textureWidth:384,textureHeight:256,multisample:0,clipBias:.001
  });
  mirror.rotation.x=-Math.PI/2;
  mirror.position.y=FLOOR_Y;
  mirror.updateMatrixWorld();
  mirror.camera.layers.set(REFLECTION_LAYER);
  const target=mirror.getRenderTarget();
  target.texture.type=THREE.UnsignedByteType;
  const travel={value:0};
  const size=new THREE.Vector2();

  function material(options,gain){
    const surface=new THREE.MeshStandardMaterial(options);
    surface.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{
        streetMirror:{value:target.texture},mirrorMatrix:mirror.material.uniforms.textureMatrix,
        waterMap:{value:waterTexture()},roadTravel:travel,wetGain:{value:gain}
      });
      const varyings='varying vec2 trackPosition; varying vec4 projectedWet;\n';
      shader.vertexShader=varyings+'uniform mat4 mirrorMatrix;\n'+
        shader.vertexShader.replace('#include <project_vertex>',wetVertex);
      shader.fragmentShader=varyings+
        'uniform sampler2D streetMirror, waterMap; uniform float roadTravel, wetGain;\n'+
        shader.fragmentShader.replace('#include <opaque_fragment>',wetFragment);
    };
    return surface;
  }

  function attach(ground){
    ground.name='wet-track-bed';
    ground.renderOrder=-10;
    ground.onBeforeRender=(renderer,scene,camera)=>{
      if(camera===mirror.camera)return;
      renderer.getDrawingBufferSize(size);
      const scale=Math.min(.5,560/Math.max(size.x,size.y));
      const width=Math.max(1,Math.round(size.x*scale));
      const height=Math.max(1,Math.round(size.y*scale));
      if(width!==target.width||height!==target.height)target.setSize(width,height);
      mirror.onBeforeRender(renderer,scene,camera);
    };
  }
  return {attach,material,scroll(distance){travel.value=distance%TILE;}};
}

// Bevel the steel crown so it catches a narrow highlight along the running
// edge. The web and the foot are separate dark metal below that highlight.
function profile(points,length){
  const shape=new THREE.Shape(points.map(([x,y])=>new THREE.Vector2(x,y)));
  return new THREE.ExtrudeGeometry(shape,{depth:length,bevelEnabled:false});
}
export function buildRails(fixed,wet,length){
  const steel=profile([[-.074,.153],[-.074,.178],[-.056,.195],[.056,.195],
    [.074,.178],[.074,.153],[.052,.144],[-.052,.144]],length);
  const base=profile([[-.113,.082],[.113,.082],[.113,.104],[.034,.12],
    [.034,.156],[-.034,.156],[-.034,.12],[-.113,.104]],length);
  const chrome=wet.material({color:'#c1e1f4',metalness:.74,roughness:.18,emissive:'#38567b'},.48);
  const carbon=new THREE.MeshStandardMaterial({color:'#1b2842',metalness:.55,roughness:.43});
  for(const lane of [-2.6,0,2.6])for(const side of [-1,1]){
    const head=new THREE.Mesh(steel,chrome),web=new THREE.Mesh(base,carbon);
    head.name='rail-head';web.name='rail-web';
    head.position.set(lane+side*.65,0,-105-length/2);
    web.position.copy(head.position);
    head.receiveShadow=web.receiveShadow=true;
    fixed.add(head,web);
  }
}

export function tieHardware(sleepers,batch,unlit){
  const pieces=batch(unlit);
  for(const s of [-1,1]){
    pieces.box('#14233c',s*.65,.054,0,.48,.055,.22);
    pieces.box('#425371',s*.815,.088,0,.106,.052,.133);
    pieces.box('#879bb6',s*.815,.119,0,.055,.016,.068);
    pieces.box('#516587',s*.478,.084,0,.088,.035,.14);
    pieces.box('#0c162b',s*.255,.056,0,.19,.012,.071);
  }
  const hardware=pieces.finish();
  // Past 90 m the fasteners are subpixel. Keep the broad ties to the far end.
  const bolts=new THREE.InstancedMesh(hardware.geometry,hardware.material,Math.min(306,sleepers.count));
  bolts.instanceMatrix=sleepers.instanceMatrix;
  bolts.name='rail-fasteners';
  sleepers.add(bolts);
}

// A repeating bay is attached to the ties so rail markers and curb lights
// move at precisely the same speed, including at the scroll wrap.
export function drainageBays(sleepers,batch,unlit,period){
  const fixtures=batch(unlit);
  for(const s of [-1,1]){
    fixtures.box('#86eeff',s*4.819,.299,0,.078,.018,.88);
    fixtures.box('#0b1324',s*4.417,.066,0,.375,.02,1.05);
    for(const edge of [-1,1]){
      fixtures.box('#576983',s*4.417+edge*.18,.086,0,.028,.02,1.08);
    }
    for(let i=-4;i<=4;i++)fixtures.box('#364761',s*4.417,.084,i*.11,.33,.018,.036);
    // Recessed cyan markers are outside the runners' footpaths.
    for(const lane of [-2.6,0,2.6]){
      const x=lane+s*.814;
      fixtures.box('#111c31',x,.134,0,.159,.055,.44);
      fixtures.box('#34c4ed',x,.166,0,.088,.016,.35);
      fixtures.box('#b8faff',x,.178,0,.047,.011,.31);
    }
  }
  const piece=fixtures.finish();
  const grates=new THREE.InstancedMesh(piece.geometry,piece.material,Math.ceil(134/period));
  const matrix=new THREE.Matrix4();
  for(let i=0;i<grates.count;i++)grates.setMatrixAt(i,matrix.makeTranslation(0,0,20-period*i));
  grates.name='drainage-and-guide-lights';
  sleepers.add(grates);
}
