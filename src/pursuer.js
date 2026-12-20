import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const SUIT='#204794', LAPEL='#305aad', SEAM='#112e69', TROUSERS='#183c83';
const SKIN='#cf906b', LIP='#8d5048', HAIR='#101626', SHIRT='#f6faff';
const black='#101420', steel='#96abc1';
const sides=[-1,1];
const cloth=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.76,side:THREE.DoubleSide});

// Sections run from the lower edge up. Each section sets height, width and
// depth radii and the forward and lateral shift of the cross-section.
function loft(sections,roundness=1,segments=24){
  const points=[],indices=[];
  const signedPower=n=>Math.sign(n)*Math.pow(Math.abs(n),roundness);
  for(const [y,width,depth,z=0,x=0] of sections){
    for(let i=0;i<segments;i++){
      const a=i/segments*Math.PI*2;
      points.push(x+width*signedPower(Math.sin(a)),y,z+depth*signedPower(Math.cos(a)));
    }
  }
  for(let row=1;row<sections.length;row++){
    for(let i=0;i<segments;i++){
      const a=(row-1)*segments+i,b=(row-1)*segments+(i+1)%segments;
      indices.push(a,b,a+segments,b,b+segments,a+segments);
    }
  }
  const top=(sections.length-1)*segments;
  for(let i=1;i<segments-1;i++)indices.push(0,i+1,i,top,top+i,top+i+1);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Bake each articulated part to one draw call, including the face and suit trim.
function part(parent,name,x=0,y=0,z=0){
  const pivot=new THREE.Group();
  pivot.name=name;
  pivot.position.set(x,y,z);
  parent.add(pivot);
  const pieces=[];
  function add(geometry,tint){
    const color=new THREE.Color(tint);
    const colors=new Float32Array(geometry.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3)color.toArray(colors,i);
    geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
    geometry.deleteAttribute('uv');
    pieces.push(geometry);
  }
  function oval(color,x,y,z,rx,ry,rz,angle=0){
    add(new THREE.SphereGeometry(1,16,10).scale(rx,ry,rz).rotateZ(angle).translate(x,y,z),color);
  }
  function line(color,radius,points){
    const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    add(new THREE.TubeGeometry(path,Math.max(4,points.length*2),radius,6,false),color);
  }
  function panel(color,points){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(points.flat(),3));
    const indices=[];
    for(let i=1;i<points.length-1;i++)indices.push(0,i,i+1);
    g.setIndex(indices);
    g.computeVertexNormals();
    add(g,color);
  }
  function finish(){
    const geometry=mergeGeometries(pieces);
    for(const piece of pieces)piece.dispose();
    const mesh=new THREE.Mesh(geometry,cloth);
    mesh.castShadow=true;
    pivot.add(mesh);
    return pivot;
  }
  return {add,oval,line,panel,finish};
}

function fabricStrip(rows,leftEdge,rightEdge){
  const points=[],indices=[];
  for(const row of rows){
    const start=points.length/3;
    points.push(...leftEdge(row),...rightEdge(row));
    if(start>0)indices.push(start-2,start-1,start,start-1,start+1,start);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function jacket(body){
  const {add,oval,line,panel,finish}=part(body,'jacket',0,1.68);
  // Taper the waist beneath the chest and flare the jacket hem over the belt.
  add(loft([
    [-.18,.508,.317],[-.12,.512,.322],[.10,.424,.26],[.25,.405,.253],
    [.42,.45,.282],[.62,.547,.33],[.84,.626,.356],[1.01,.66,.326],
    [1.105,.565,.272],[1.18,.347,.216],[1.22,.21,.19]
  ],.85),SUIT);
  oval(SKIN,0,1.248,.01,.193,.224,.18);
  oval(SHIRT,0,1.191,-.033,.235,.092,.212);
  // Width of the shirt opening and the outside of the lapel at each height.
  const front=[
    [.307,.004,.024,.299],[.485,.063,.168,.343],[.67,.124,.285,.390],
    [.831,.177,.382,.422],[.933,.201,.436,.417],[1.018,.215,.477,.385],
    [1.086,.198,.365,.349],[1.15,.158,.35,.316]
  ];
  for(const s of sides){
    // Trapezius, lats and the two stretched chest panels.
    oval(SUIT,s*.364,1.081,-.035,.427,.155,.243,-s*.29);
    oval(SUIT,s*.365,.798,-.153,.259,.395,.211,-s*.45);
    oval(SUIT,s*.306,.853,.135,.354,.24,.251,s*.09);
    oval(SUIT,s*.253,.937,-.158,.328,.188,.192,-s*.23);
    const inside=([y,w,,z])=>[s*w,y,z+.016];
    const outside=([y,,w,z])=>[s*w,y,z-.01];
    add(fabricStrip(front,([y,,,z])=>[0,y,z+.015],inside),SHIRT);
    add(fabricStrip(front,inside,outside),LAPEL);
    line(SEAM,.006,front.slice(0,6).map(outside));
    panel(LAPEL,[[s*.214,1.00,.404],[s*.392,1.127,.340],[s*.171,1.247,.19]]);
    panel('#d5e3f5',[[s*.006,1.055,.4],[s*.157,1.24,.215],[s*.23,1.141,.36],[s*.183,.958,.449]]);
    panel(SKIN,[[0,1.064,.407],[s*.125,1.19,.323],[s*.126,1.25,.151],[0,1.255,.163]]);
    panel(SHIRT,[[s*.125,1.19,.323],[s*.126,1.25,.151],[s*.157,1.24,.215],[s*.218,1.147,.36]]);
    line(SEAM,.009,[[s*.18,.10,.258],[s*.306,.125,.204],[s*.414,.145,.101]]);
    panel('#204fa0',[[s*.18,.10,.259],[s*.306,.125,.207],[s*.414,.145,.102],[s*.399,.09,.117],[s*.292,.067,.217],[s*.18,.042,.264]]);
  }
  line('#bbcbdf',.004,front.slice(0,7).map(([y,,,z])=>[0,y,z+.017]));
  for(const [y,z] of [[.932,.436],[.781,.433],[.627,.408]])oval('#bdd0e1',0,y,z,.011,.011,.006);
  line(SEAM,.009,[[0,.30,.281],[0,.09,.272],[-.054,-.177,.322]]);
  for(const [y,z] of [[.27,.278],[.054,.281]])oval(black,0,y,z,.031,.031,.014);
  line(SEAM,.007,[[0,1.15,-.243],[0,.955,-.348],[0,.79,-.36],[0,.47,-.303],[0,.243,-.263],[0,-.17,-.288]]);
  return finish();
}

function makeHead(torso){
  const {add,oval,line,panel,finish}=part(torso,'head',0,1.536,.028);
  add(loft([
    [-.271,.087,.098,.091],[-.244,.134,.147,.057],[-.177,.194,.183,.017],
    [-.077,.218,.20,.008],[.01,.228,.217],[.126,.22,.211],[.224,.177,.175],
    [.272,.074,.108,-.022]
  ],.76),SKIN);
  for(const s of sides){
    oval(SKIN,s*.227,-.012,-.006,.045,.08,.047,-s*.12);
    oval('#aa6651',s*.25,-.012,.019,.018,.048,.022);
    oval('#fff6e9',s*.092,.008,.204,.061,.024,.012,s*.11);
    oval('#392527',s*.086,.009,.216,.021,.022,.007);
    oval('#141321',s*.086,.01,.221,.012,.014,.005);
    oval('#ffffff',s*.080,.017,.227,.004,.004,.003);
    line('#201923',.009,[[s*.033,.018,.221],[s*.091,.033,.22],[s*.151,.026,.198]]);
    line(HAIR,.015,[[s*.025,.053,.222],[s*.11,.096,.22],[s*.173,.081,.194]]);
    // Angular black half-rims, temples and bridge.
    line(black,.008,[[s*.017,.039,.24],[s*.094,.052,.238],[s*.187,.054,.215]]);
    line('#3c3d45',.0045,[[s*.021,.035,.24],[s*.038,-.029,.243],[s*.147,-.033,.225],[s*.183,-.013,.218],[s*.187,.054,.215]]);
    line(black,.009,[[s*.184,.051,.218],[s*.217,.059,.13],[s*.239,.048,-.043]]);
    oval(steel,s*.17,.053,.222,.009,.004,.004);
    oval(HAIR,s*.198,.125,-.008,.052,.135,.159,-s*.11);
    oval(HAIR,s*.217,.045,.075,.023,.09,.047);
  }
  line(black,.0075,[[-.025,.032,.24],[0,.037,.249],[.025,.032,.24]]);
  add(loft([[-.088,.032,.017,.217],[-.068,.041,.036,.232],[-.044,.025,.031,.227],[.048,.014,.012,.214]],.89,12),SKIN);
  line(LIP,.008,[[-.076,-.137,.204],[-.02,-.145,.216],[.046,-.144,.211],[.078,-.132,.203]]);
  oval('#ba765e',0,-.163,.202,.049,.01,.01);
  // A close-cut nape and short, uneven combed locks above the forehead.
  oval(HAIR,0,.19,-.039,.244,.146,.244);
  oval(HAIR,0,.072,-.112,.232,.222,.165);
  for(let i=-4;i<=4;i++){
    const x=i*.046, y=.269-Math.abs(i)*.01;
    const tip=.137+Math.abs(i)*.005+Math.sin(i*2.3)*.022;
    const sweep=i>1 ? .032 : -.05;
    add(loft([[tip,.002,.002,.229-Math.abs(x)*.35,x+sweep],
      [y-.055,.038,.036,.192-Math.abs(x)*.28,x+sweep*.50],
      [y,.058,.082,.13-Math.abs(x)*.21,x],
      [y+.052,.045,.068,.048,x+.01],
      [y+.082+.014*Math.sin(i*2),.005,.007,-.04,x+.026]],.96,12),i%2?'#121a2e':'#171f32');
  }
  for(const s of sides){
    panel(HAIR,[[s*.11,.266,.13],[s*.262,.207,.085],[s*.187,.152,.076]]);
  }
  return finish();
}

function makeArm(torso,s){
  const upper=part(torso,'upper-arm',s*.657,.966);
  // The deltoid overlaps the sleeve. The back and front bulges pivot together.
  upper.oval(SUIT,s*.043,-.025,0,.281,.269,.295,-s*.2);
  upper.add(loft([[-.625,.158,.163,0,s*.175],[-.56,.18,.179,0,s*.17],
    [-.357,.225,.242,0,s*.153],[-.158,.211,.237,0,s*.108],[.045,.173,.211,0,s*.068]]),SUIT);
  upper.oval('#224999',s*.145,-.306,.104,.202,.272,.167,-s*.21);
  upper.oval(SUIT,s*.161,-.289,-.111,.20,.288,.155,-s*.19);
  const arm=upper.finish();
  const lower=part(arm,'forearm',s*.175,-.586,0);
  lower.add(loft([[-.569,.135,.133,0,-s*.042],[-.517,.139,.135,0,-s*.039],
    [-.33,.164,.163,0,-s*.015],[-.183,.194,.214,.015],[-.062,.191,.187],
    [.035,.165,.16],[.097,.112,.114]]),SUIT);
  lower.oval(SUIT,0,-.001,-.036,.174,.164,.164);
  lower.add(loft([[-.609,.126,.123,0,-s*.045],[-.548,.129,.125,0,-s*.043]],.87),SHIRT);
  for(let i=0;i<3;i++)lower.oval(black,s*.095,-.508+i*.043,-.04,.017,.016,.017);
  lower.oval(SKIN,-s*.056,-.722,.01,.128,.167,.125);
  for(let i=0;i<4;i++)lower.oval(SKIN,-s*.062,-.79,.101-i*.053,.108,.078,.042);
  lower.oval(SKIN,-s*.135,-.699,.073,.072,.103,.064,s*.21);
  return {arm,elbow:lower.finish()};
}

function makeLeg(body,s){
  const upper=part(body,'thigh',s*.247,1.59);
  upper.add(loft([[-.795,.169,.175,.018],[-.71,.184,.184,.016],[-.53,.223,.229,.027],
    [-.31,.255,.284,.019],[-.102,.258,.272,-.003],[.062,.214,.222,-.01]],.92),TROUSERS);
  upper.oval(TROUSERS,0,-.085,-.103,.235,.255,.207);
  upper.oval('#1c4189',s*.054,-.378,.083,.19,.342,.198,s*.06);
  const leg=upper.finish();
  const lower=part(leg,'shin',0,-.75,.015);
  lower.oval(TROUSERS,0,-.012,.002,.177,.164,.173);
  lower.add(loft([[-.743,.148,.157,0],[-.678,.156,.159],[-.575,.136,.141],
    [-.37,.169,.202,-.045],[-.236,.193,.222,-.052],[-.132,.188,.188,-.021],
    [.026,.155,.16]],.87),TROUSERS);
  lower.add(loft([[-.837,.165,.303,.096],[-.779,.17,.305,.097],[-.733,.162,.274,.078],
    [-.698,.157,.223,.043],[-.629,.134,.142,-.015]],.72),'#131a26');
  lower.oval('#1d2637',0,-.755,.253,.158,.065,.151);
  lower.add(loft([[-.842,.17,.313,.098],[-.80,.17,.313,.098]],.78),'#080d15');
  for(let i=0;i<3;i++)lower.line('#414960',.008,[[-.067,-.675-i*.021,.14+i*.041],[0,-.667-i*.021,.158+i*.041],[.067,-.675-i*.021,.14+i*.041]]);
  return {leg,knee:lower.finish()};
}

export function userPerson(){
  const root=new THREE.Group(),body=new THREE.Group();
  root.name='pursuer';
  root.add(body);
  body.scale.setScalar(.87);
  const torso=jacket(body);
  const head=makeHead(torso);
  const arms=sides.map(side=>makeArm(torso,side));
  const legs=sides.map(side=>makeLeg(body,side));
  const material=cloth.clone();
  material.transparent=true;
  material.forceSinglePass=true;
  root.traverse(node=>{if(node.isMesh)node.material=material;});
  function animate(time,running,dt=1/60){
    const phase=time*12.5,step=running?Math.sin(phase):0;
    const blend=1-Math.exp(-18*dt);
    body.position.y=running?Math.abs(step)*.078:Math.sin(time*2.5)*.01;
    torso.rotation.x=THREE.MathUtils.damp(torso.rotation.x,running ? .22 : 0,16,dt);
    torso.rotation.y=THREE.MathUtils.damp(torso.rotation.y,step*.16,16,dt);
    head.rotation.x=-torso.rotation.x*.6;
    for(let i=0;i<2;i++){
      const stride=step*sides[i];
      const {arm,elbow}=arms[i],{leg,knee}=legs[i];
      arm.rotation.x=THREE.MathUtils.lerp(arm.rotation.x,running ? .35+stride*.83 : -.08,blend);
      arm.rotation.z=sides[i]*(running ? .025 : -.021);
      elbow.rotation.x=THREE.MathUtils.lerp(elbow.rotation.x,running ? -1.26+stride*.18 : -.24,blend);
      leg.rotation.x=THREE.MathUtils.lerp(leg.rotation.x,running ? -stride*.74-.23 : 0,blend);
      knee.rotation.x=THREE.MathUtils.lerp(knee.rotation.x,running ? .46+Math.max(0,-stride)*.70 : 0,blend);
    }
  }
  return {root,body,head,material,animate};
}
