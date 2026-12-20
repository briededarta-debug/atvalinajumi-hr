import {test} from 'node:test';
import assert from 'node:assert/strict';
import {employeesByName,readResult} from '../lib/lookup.js';
const people=[{vards:'Anna',uzvards:'Liepa'},{vards:'Laura',uzvards:'Ziediņa'}];
test('Bez filtra redzami visi darbinieki',()=>assert.deepEqual(employeesByName(people),people));
test('Meklēšana pēc vārda un uzvārda',()=>assert.deepEqual(employeesByName(people,' LAURA  Ziediņa '),[people[1]]));
test('Neatrasts darbinieks saņem skaidru atbildi',()=>{
 const r=readResult(employeesByName(people,'Pēteris Sniegs'));
 assert.equal(r.content[1].text,'Nekas nav atrasts.');
 assert.deepEqual(JSON.parse(r.content[0].text),[]);
});
