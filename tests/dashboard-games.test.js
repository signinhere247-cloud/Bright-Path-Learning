import test from 'node:test';
import assert from 'node:assert/strict';
import {dashboardGames} from '../src/dashboard-games.js';
import {completeDiscovery} from '../src/villageActivities.js';
test('game list preserves existing discovery ids and does not mutate rewards',()=>{const save={coins:10,discoveries:{pond:'2026-12-02'}};const before=structuredClone(save);const games=dashboardGames(save,'2026-12-02');assert.equal(games.length,6);assert.equal(games.filter(g=>g.claimed).length,1);assert.deepEqual(save,before);assert.equal(dashboardGames(save,'2026-12-03').filter(g=>g.claimed).length,0)});
test('existing game engine awards once per day and updates dashboard',()=>{const first=completeDiscovery({coins:0},'pond','Frogs','2026-12-02');assert.equal(first.earned,8);assert.equal(dashboardGames(first.save,'2026-12-02')[0].claimed,true);assert.equal(completeDiscovery(first.save,'pond','Frogs','2026-12-02').earned,0)});
