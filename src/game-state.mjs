import {speedAt} from './difficulty.js';

export const LANES = [-2.6, 0, 2.6];
export const SHIELD_CAP=3;
export function newRun() {
  return { status: 'playing', distance: 0, rice: 0, tokens: 0, shields:0, speed: 16, hits: 0, invulnerable: 0, time: 0, magnetUntil: 0 };
}
export function stepRun(run, dt,minimumSpeed=0) {
  if (run.status !== 'playing') return;
  run.time += dt;
  run.speed = Math.max(minimumSpeed,speedAt(run.distance));
  run.distance += run.speed * dt;
  run.invulnerable = Math.max(0, run.invulnerable - dt);
}
export function takeHit(run) {
  if (run.status !== 'playing' || run.invulnerable > 0) return 'ignored';
  run.invulnerable = 1.7;
  if(run.shields>0){run.shields--;return 'shielded';}
  run.hits++;
  if (run.hits >= 2) { run.status = 'over'; return 'caught'; }
  return 'warning';
}
export function collectShield(run){
  if(run.status!=='playing'||run.shields>=SHIELD_CAP)return false;
  run.shields++;return true;
}
export function collectPickup(run,type){
  if(run.status!=='playing')return false;
  if(type==='shield')return collectShield(run);
  if(type==='rice')run.rice++;
  else if(type==='token')run.tokens++;
  else return false;
  return true;
}
export function collision(player, obstacle) {
  const px = player.x ?? LANES[player.lane];
  if (Math.abs(px - LANES[obstacle.lane]) > 1.03) return false;
  if (obstacle.type === 'barrier') return player.height < 1.15;
  if (obstacle.type === 'gate') return !player.sliding || player.height > 0.25;
  return true;
}
export function makeRow(index, random = Math.random) {
  const safeLane = Math.floor(random() * 3);
  const blocked = [0, 1, 2].filter(l => l !== safeLane);
  const count = index < 3 ? 1 : random() < .62 ? 2 : 1;
  const obstacles = blocked.slice(0, count).map(lane => ({
    lane, type: index === 0 ? 'barrier' : ['barrier', 'gate', 'train'][Math.floor(random() * 3)]
  }));
  return { safeLane, obstacles };
}
