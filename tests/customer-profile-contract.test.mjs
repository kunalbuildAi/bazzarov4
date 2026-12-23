import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { customerProfileOrigin, validateCustomerProfile, normalizeProfileChange, requestCustomerProfile } from "../lib/customerProfile.ts";

const A={uid:"fixture-user-a",phone:"+919876543210"};
const address={id:"address-a",fullName:"Fixture Recipient",phone:"+919876543210",addressLine1:"Synthetic Address",addressLine2:"",city:"Delhi",state:"Delhi",postalCode:"110001",isDefault:true};
const envelope=(overrides={})=>({profile:{...A,revision:"v1",fullName:"Fixture Customer",email:"fixture@example.invalid",memberSince:"2026-12-23",addresses:[address],...overrides}});
const origin="https://staging.example.invalid";
const token="synthetic.fixture.token";

test("trusted HTTPS origin is a bare origin and absent config never fetches",async()=>{
  for(const value of [undefined,"http://staging.example.invalid","https://user@staging.example.invalid","https://staging.example.invalid/api","https://staging.example.invalid/?token=x","https://staging.example.invalid/#x"]) assert.equal(customerProfileOrigin(value),null);
  assert.equal(customerProfileOrigin(origin),origin);
  const original=globalThis.fetch;
  let called=0; globalThis.fetch=async()=>{called++; throw Error("unexpected")};
  try { assert.equal(await requestCustomerProfile("",A,token),null); assert.equal(await requestCustomerProfile(origin,A,""),null); assert.equal(called,0); } finally { globalThis.fetch=original; }
});
test("profile identity must match verified UID and canonical mobile; malformed responses rejected",()=>{
  assert.equal(validateCustomerProfile(envelope(),A)?.uid,A.uid);
  assert.equal(validateCustomerProfile(envelope({uid:"fixture-user-b"}),A),null);
  assert.equal(validateCustomerProfile(envelope({phone:"+919123456789"}),A),null);
  assert.equal(validateCustomerProfile(envelope({addresses:[address,{...address}]}),A),null);
  assert.equal(validateCustomerProfile(envelope({addresses:[address,{...address,id:"second"}]}),A),null);
  assert.equal(validateCustomerProfile(envelope({addresses:[{...address,postalCode:"bad"}]}),A),null);
  assert.equal(validateCustomerProfile(envelope({fullName:""}),A)?.fullName,"");
});
test("mutation fields are allowlisted; identity cannot be changed or smuggled",()=>{
  assert.deepEqual(normalizeProfileChange({type:"set-name",fullName:" Fixture ",phone:"other",email:"other",uid:"other",role:"admin"}),{type:"set-name",fullName:"Fixture"});
  assert.equal(normalizeProfileChange({type:"set-email",email:"other"}),null);
  assert.equal(normalizeProfileChange({type:"add-address",address:{...address,postalCode:"invalid"}}),null);
  assert.equal(normalizeProfileChange({type:"delete-address",id:"../x"}),null);
});
test("GET uses token header and fixed HTTPS path with no PII, credential cookies, redirects or cache",async()=>{
  const original=globalThis.fetch;
  globalThis.fetch=async(url,opts)=>{
    assert.equal(url,origin+"/wp-json/bazzaro/v2/customer/profile");
    assert.equal(opts.method,"GET"); assert.equal(opts.headers.Authorization,"Bearer "+token);
    assert.equal(opts.credentials,"omit"); assert.equal(opts.redirect,"error"); assert.equal(opts.cache,"no-store");
    assert.equal(opts.body,undefined);
    return new Response(JSON.stringify(envelope()),{status:200});
  };
  try { assert.equal((await requestCustomerProfile(origin,A,token))?.revision,"v1"); } finally { globalThis.fetch=original; }
});
test("PATCH requires new revision and actual saved mutation acknowledgement",async()=>{
  const before=validateCustomerProfile(envelope(),A);
  const change={type:"set-name",fullName:"Updated Fixture"};
  const original=globalThis.fetch;
  let result=envelope({revision:"v2",fullName:"Updated Fixture"});
  globalThis.fetch=async(url,opts)=>{
    assert.equal(url,origin+"/wp-json/bazzaro/v2/customer/profile");
    assert.equal(opts.method,"PATCH"); assert.equal(opts.headers.Authorization,"Bearer "+token);
    assert.deepEqual(JSON.parse(opts.body),{revision:"v1",change});
    return new Response(JSON.stringify(result),{status:200});
  };
  try {
    assert.equal((await requestCustomerProfile(origin,A,token,{before,change}))?.fullName,"Updated Fixture");
    result=envelope({revision:"v2"}); assert.equal(await requestCustomerProfile(origin,A,token,{before,change}),null);
    result=envelope({revision:"v1",fullName:"Updated Fixture"}); assert.equal(await requestCustomerProfile(origin,A,token,{before,change}),null);
    result=envelope({uid:"fixture-user-b",revision:"v2",fullName:"Updated Fixture"}); assert.equal(await requestCustomerProfile(origin,A,token,{before,change}),null);
  } finally { globalThis.fetch=original; }
});
test("address addition, removal, default require persisted change; failed or ambiguous writes never success",async()=>{
  const before=validateCustomerProfile(envelope(),A);
  const added={...address,id:"new-address",addressLine1:"Synthetic Second",isDefault:false};
  const {id,...input}=added;
  const original=globalThis.fetch;
  let result=envelope({revision:"v2",addresses:[address,added]});
  globalThis.fetch=async()=>new Response(JSON.stringify(result),{status:200});
  try {
    assert.equal((await requestCustomerProfile(origin,A,token,{before,change:{type:"add-address",address:input}}))?.addresses.length,2);
    result=envelope({revision:"v2",addresses:[address]});
    assert.equal(await requestCustomerProfile(origin,A,token,{before,change:{type:"add-address",address:input}}),null);
    result=envelope({revision:"v2",addresses:[]});
    assert.equal((await requestCustomerProfile(origin,A,token,{before,change:{type:"delete-address",id:"address-a"}}))?.addresses.length,0);
    result=envelope({revision:"v2",addresses:[{...address,isDefault:false}]});
    assert.equal(await requestCustomerProfile(origin,A,token,{before,change:{type:"set-default-address",id:"address-a"}}),null);
    globalThis.fetch=async()=>new Response("conflict",{status:409});
    assert.equal(await requestCustomerProfile(origin,A,token,{before,change:{type:"delete-address",id:"address-a"}}),null);
    globalThis.fetch=async()=>{throw Error("timeout")};
    assert.equal(await requestCustomerProfile(origin,A,token,{before,change:{type:"delete-address",id:"address-a"}}),null);
  } finally { globalThis.fetch=original; }
});
test("auth source removes legacy PII storage, scopes async results to current identity and checkout explicitly remains disabled",()=>{
  const auth=readFileSync(new URL("../lib/auth.tsx",import.meta.url),"utf8");
  assert(!/localStorage\.(?:getItem|setItem)/.test(auth));
  assert(auth.includes('localStorage.removeItem("bazzaro-auth-user-v3")'));
  assert(auth.includes("same(identity,currentIdentity())")&&auth.includes("epoch===generation"));
  const checkout=readFileSync(new URL("../components/pages/CheckoutPageView.tsx",import.meta.url),"utf8");
  assert(checkout.includes("No guest or prepaid order can be submitted here"));
});

test("customer order projection validates INR status and values and rejects unsupported status without fake success",async()=>{
  const {validateCustomerOrders}=await import("../lib/customerOrders.ts");
  const order={id:"fixture-order",placedAt:"2026-12-23",status:"processing",total:999,currency:"INR",
    items:[{slug:"fixture",name:"Fixture",price:999,currency:"INR",qty:1}],eta:"",privateNote:"should not project"};
  const accepted=validateCustomerOrders({orders:[order]});
  assert.equal(accepted?.length,1);
  assert.equal(accepted[0].privateNote,undefined);
  for(const bad of [{...order,status:"refunded"},{...order,status:"pending"},{...order,total:-1},{...order,currency:"USD"},{...order,placedAt:"invalid"}]) assert.equal(validateCustomerOrders({orders:[bad]}),null);
  assert.equal(validateCustomerOrders({orders:[order,order]}),null);
  assert.equal(validateCustomerOrders({orders:[]})?.length,0);
});
