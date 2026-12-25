import {test} from 'node:test';
import assert from 'node:assert/strict';
import {hoopGeometry,toteFit,giftingBudget} from '../lib/planningCalculators.ts';
test('hoop geometry subtracts band twice and rejects impossible or missing dimensions',()=>{
 assert.deepEqual(hoopGeometry(20,2),{inner:16,outer:20,thickness:2});
 assert.equal(hoopGeometry(4,2),null);assert.equal(hoopGeometry(NaN,2),null);assert.equal(hoopGeometry(20,-1),null);
});
test('tote checks both orientations and opening separately from inside width',()=>{
 const data=toteFit(24,32,3,32,38,10,30,1);
 assert.equal(data[0].passes,true);assert.equal(data[1].passes,false);assert.equal(data[1].clearance.opening,-3);
 assert.equal(toteFit(20,30,4,35,40,8,15,0).every(x=>!x.passes),true);
 assert.equal(toteFit(20,30,4,35,40,8,25,-1),null);
 assert.equal(toteFit(20,30,4,35,40,0,25,0),null);
});
test('gifting budget is capped in paise with reserve units and separate cost allowance',()=>{
 assert.deepEqual(giftingBudget(20000,20,2,2000),{units:22,available:18000,perItem:818.18,leftover:0.04,shortfall:0});
 assert.equal(giftingBudget(100,3,0,0).perItem,33.33);
 assert.equal(giftingBudget(100,3,0,110).shortfall,10);
 assert.equal(giftingBudget(100,0,0,0),null);
 assert.equal(giftingBudget(100,1.5,0,0),null);
});
