import test from 'node:test';
import assert from 'node:assert/strict';
import {parentPasswordAction} from '../src/cloudFamily.js';
test('password login uses supplied credentials and checks session',async()=>{let called;const client={auth:{signInWithPassword:async x=>{called=x;return {data:{session:{}}}}}};assert.equal(await parentPasswordAction('login','parent@example.com','password',client),true);assert.deepEqual(called,{email:'parent@example.com',password:'password'});});
test('registration rejects short passwords before network call',async()=>{await assert.rejects(parentPasswordAction('register','parent@example.com','short',{}),/12 characters/);});
test('authentication errors are generic',async()=>{await assert.rejects(parentPasswordAction('login','parent@example.com','password',{auth:{signInWithPassword:async()=>({error:{message:'private detail'}})}}),/Account request could not be completed/);});
