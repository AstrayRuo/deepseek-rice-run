import * as THREE from 'three';
import {riceBasin} from './models.js';

let template;
export function shieldBasin(){
  if(!template){
    template=riceBasin();template.name='iron-basin-shield';
    for(const child of [...template.children])if(child.material.metalness<.9)template.remove(child);
    const halo=new THREE.Mesh(new THREE.TorusGeometry(.5,.016,6,40),new THREE.MeshBasicMaterial({color:'#80dfff',transparent:true,opacity:.85,depthWrite:false}));
    halo.rotation.x=-Math.PI/2;halo.position.y=-.08;template.add(halo);
  }
  return template.clone();
}
