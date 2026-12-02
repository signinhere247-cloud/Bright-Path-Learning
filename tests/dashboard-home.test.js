import test from 'node:test';import assert from 'node:assert/strict';import {homeAvatarSummary} from '../src/dashboard-home.js';
test('home summary reflects current explorer without modifying saved furniture',()=>{const save={profile:'Explorer A',placed:[{item:'chair'}]};const before=JSON.stringify(save);assert.deepEqual(homeAvatarSummary(save),{name:'Explorer A',placed:1});assert.equal(JSON.stringify(save),before);});
test('empty home summary has no invented furniture',()=>assert.deepEqual(homeAvatarSummary(),{name:'Explorer',placed:0}));
