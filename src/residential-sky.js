import * as THREE from 'three';
import {residentialLights} from './city-details.js';

// The sky is drawn in camera directions. The sun stays circular in portrait
// and landscape, and stays at the horizon when the camera climbs onto a train.
function clouds(){
  const pixels=new Uint8Array(256*256);
  let seed=19473;
  for(let i=0;i<pixels.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    pixels[i]=seed>>>24;
  }
  const texture=new THREE.DataTexture(pixels,256,256,THREE.RedFormat);
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps=true;texture.needsUpdate=true;
  return texture;
}

const vertexShader=`
  varying vec3 ray;
  void main(){
    vec2 scale=vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    ray=vec3(position.xy/scale,-1.)*mat3(viewMatrix);
    gl_Position=vec4(position.xy,1.,1.);
  }
`;
const fragmentShader=`
  varying vec3 ray;
  uniform sampler2D field;
  uniform float warmth, twilight, travel, nightfall;
  float noise(vec2 p){return texture2D(field,p/256.).r;}
  float cloud(vec2 p){
    return .49*noise(p)+.255*noise(p*2.04+19.)+.14*noise(p*4.2+8.)+
      .075*noise(p*8.3+17.)+.04*noise(p*16.);
  }
  void main(){
    vec3 dir=normalize(ray);
    float h=max(0.,dir.y);
    vec2 p=vec2(atan(dir.x,-dir.z),h);
    vec2 sunPos=mix(vec2(-.22,.43),vec2(.011,.096),warmth);
    sunPos.y-=.05*twilight;
    float d=length((p-sunPos)*vec2(cos(h),1.));
    vec3 noon=mix(vec3(.73,.89,.995),vec3(.18,.55,.89),smoothstep(0.,.38,h));
    vec3 horizon=mix(vec3(1.,.73,.41),vec3(1.,.47,.34),twilight);
    vec3 gold=mix(horizon,vec3(.94,.405,.42),smoothstep(.018,.19,h));
    gold=mix(gold,vec3(.41,.29,.56),smoothstep(.11,.32,h));
    gold=mix(gold,vec3(.13,.15,.39),smoothstep(.24,.49,h));
    vec3 sky=mix(noon,gold,warmth);
    float halo=exp(-d*6.)*warmth;
    sky+=vec3(.33,.3,.08)*halo;
    // Long cloud banks with a fine sunlit lower rim and wispy high trails.
    vec2 q=p*vec2(4.1,21.)+vec2(travel*.00016,12.42);
    q.y+=.3*sin(q.x*2.1)+.48*noise(q*1.3);
    float n=cloud(q);
    float shape=smoothstep(.51,.7,n)*smoothstep(.015,.115,h);
    float rim=smoothstep(.48,.61,n)*(1.-smoothstep(.55,.69,n));
    vec3 under=mix(vec3(.91,.966,1.),vec3(.47,.265,.48),warmth);
    vec3 edge=mix(vec3(1.),vec3(1.,.67,.38),warmth);
    sky=mix(sky,under,shape*.78);
    sky=mix(sky,edge,rim*.84*smoothstep(.018,.12,h));
    float wisp=cloud(p*vec2(6.,74.)+vec2(23.,travel*.00015));
    sky=mix(sky,edge,.43*smoothstep(.53,.74,wisp)*smoothstep(.045,.22,h));
    float radius=mix(.023,.044,warmth);
    float disc=1.-smoothstep(radius-.0014,radius+.0014,d);
    sky=mix(sky,vec3(1.,.76,.35),.83*exp(-d*16.));
    sky=mix(sky,mix(vec3(1.,.76,.37),vec3(1.,1.,.91),smoothstep(-radius,radius,h-sunPos.y)),disc);
    sky+=vec3(.18,.13,.05)*exp(-abs(h-sunPos.y)*160.-abs(p.x-sunPos.x)*4.)*warmth;
    sky=mix(sky,vec3(.14,.26,.46),nightfall);
    // Artist palette above is in sRGB.
    gl_FragColor=vec4(pow(clamp(sky,0.,1.),vec3(2.2)),1.);
    #include <colorspace_fragment>
  }
`;

export function residentialSky(scene){
  const uniforms={field:{value:clouds()},warmth:{value:0},twilight:{value:0},travel:{value:0},nightfall:{value:0}};
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
    vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false,toneMapped:false
  }));
  sky.frustumCulled=false;sky.renderOrder=-1000;sky.name='residential-sky';
  sky.raycast=()=>{};
  scene.add(sky);
  const sun=scene.children.find(o=>o.isDirectionalLight);
  const ambient=scene.children.find(o=>o.isHemisphereLight);
  const palette=['#d5e7ef','#ffc490','#d78590','#234477','#fff4e3','#ffbe75','#ffe6f8',
    '#dcecff','#ffd4bd','#8adfff','#b8a68b','#a06c78','#b388cd'].map(hex=>new THREE.Color(hex));
  const [haze,gold,rose,blue,noon,sunset,moon,skyBlue,peach,night,stone,clay,violet]=palette;
  const smooth=THREE.MathUtils.smoothstep;
  return (distance,entry)=>{
    const warm=smooth(distance,240,3000);
    const late=smooth(distance,3050,entry);
    const dark=smooth(distance,entry-15,entry+26);
    uniforms.travel.value=distance;
    uniforms.warmth.value=warm;
    uniforms.twilight.value=late;
    uniforms.nightfall.value=dark;
    residentialLights(.13+.87*smooth(distance,1610,3450));
    sun.color.copy(noon).lerp(sunset,warm).lerp(moon,dark);
    sun.intensity=THREE.MathUtils.lerp(3.1-.74*warm-.86*late,.71,dark);
    sun.position.set(-30+24*warm,45-28*warm,28-76*warm);
    ambient.color.copy(skyBlue).lerp(peach,warm).lerp(night,dark);
    ambient.groundColor.copy(stone).lerp(clay,warm).lerp(violet,dark);
    ambient.intensity=THREE.MathUtils.lerp(1.48-.3*warm,1.19,dark);
    scene.fog.color.copy(haze).lerp(gold,warm).lerp(rose,late*.72).lerp(blue,dark);
    scene.fog.near=78-27*warm-15*dark;
    scene.fog.far=210-58*dark;
    scene.environmentIntensity=THREE.MathUtils.lerp(.46-.14*warm,.15,dark);
  };
}
