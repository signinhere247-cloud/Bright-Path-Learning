import test from 'node:test';
import assert from 'node:assert/strict';
import {dashboardRewards} from '../src/dashboard-rewards.js';
test('reward dashboard reads balances independently and never mutates saves',()=>{const a={coins:120},b={coins:4};const before=JSON.stringify(a);const first=dashboardRewards(a,[],'2026-12-02');assert.equal(first.coins,120);assert.equal(dashboardRewards(b,[],'2026-12-02').coins,4);assert.deepEqual(dashboardRewards(a,[],'2026-12-02'),first);assert.equal(JSON.stringify(a),before)});
test('reward counts are consistent and invalid balances are not displayed',()=>{const data=dashboardRewards({coins:-1},[],'2026-12-02');assert.equal(data.coins,0);assert.equal(data.earned+data.remaining,data.total);assert.ok(data.badges.length<=data.earned)});
