import test from 'node:test';import assert from 'node:assert/strict';import {validate} from '../lib/validation.js';
const valid={darbinieks_id:1,sakums:'2027-01-01',beigas:'2027-01-07',veids:'Ikgadējais'};
test('Derīgs pieteikums',()=>assert.equal(validate(valid),null));
test('Apgriezti datumi',()=>assert.ok(validate({...valid,beigas:'2026-12-31'})));
test('Neeksistējošs datums',()=>assert.ok(validate({...valid,sakums:'2027-02-30'})));
test('Nav darbinieka',()=>assert.ok(validate({...valid,darbinieks_id:''})));
test('Nepareizs veids',()=>assert.ok(validate({...valid,veids:'cits'})));