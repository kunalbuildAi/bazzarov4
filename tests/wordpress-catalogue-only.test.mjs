import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const retired=JSON.parse(readFileSync(new URL("../lib/data/retiredProductSlugs.json", import.meta.url), "utf8"));
const source = readFileSync(new URL("../lib/data/products.ts", import.meta.url), "utf8");

// Exercise the real catalogue accessor in isolation with a substitute public
// feed; no live order, secret, third-party service, or database is involved.
async function loadCatalogue(remote) {
  const stub = remote === null ? 'throw new Error("feed offline");' : 'return '+JSON.stringify(remote)+';';
  const matcherUri="data:text/javascript;base64,"+Buffer.from(ts.transpileModule(readFileSync(new URL("../lib/catalogueCategory.ts",import.meta.url),"utf8"),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText).toString("base64");
  const editorialCopy=JSON.parse(readFileSync(new URL("../lib/data/productEditorialCopy.json",import.meta.url),"utf8"));
  const photoManifest=JSON.parse(readFileSync(new URL("../lib/data/releasedProductPhotos.json",import.meta.url),"utf8"));
  const photoSource=readFileSync(new URL("../lib/productPhotos.ts",import.meta.url),"utf8").replace('import releasedProductPhotos from "./data/releasedProductPhotos.json";','const releasedProductPhotos='+JSON.stringify(photoManifest)+';');
  const photoUri="data:text/javascript;base64,"+Buffer.from(ts.transpileModule(photoSource,{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText).toString("base64");
  const fixture = source.replace('import retiredProductSlugs from "./retiredProductSlugs.json";','const retiredProductSlugs='+JSON.stringify(retired)+';').replace('"@/lib/productPhotos"',JSON.stringify(photoUri)).replace('import productEditorialCopy from "./productEditorialCopy.json";','const productEditorialCopy='+JSON.stringify(editorialCopy)+';').replace('"@/lib/catalogueCategory"',JSON.stringify(matcherUri)).replace(
    'import { fetchWordPressProducts } from "@/lib/wordpress";',
    'async function fetchWordPressProducts() { '+stub+' }'
  );
  assert.notEqual(fixture, source, "WordPress feed is not the catalogue source");
  const { outputText } = ts.transpileModule(fixture, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import("data:text/javascript;base64,"+Buffer.from(outputText).toString("base64"));
}

test("unavailable WordPress feed keeps editorial products but never confirms local stock", async () => {
  const m = await loadCatalogue(null);
  const list = await m.getProductsAsync();
  assert.equal(list.length,23);
  assert(list.every(p=>p.stock===undefined));
  assert.equal(m.getProduct("croissant-dome-hoops").stock,undefined);
  assert(m.products.every(p=>p.stock===undefined));
});

test("WordPress supplies valid INR price and stock, including explicit zero", async () => {
  const m = await loadCatalogue([
    {slug:"croissant-dome-hoops",currency:"INR",price:1250,stock:4},
    {slug:"corda-braided-rope-hoops",currency:"INR",price:900,stock:0},
  ]);
  const list=await m.getProductsAsync();
  assert.equal(list.find(p=>p.slug==="croissant-dome-hoops").price,1250);
  assert.equal(list.find(p=>p.slug==="croissant-dome-hoops").stock,4);
  assert.equal(list.find(p=>p.slug==="corda-braided-rope-hoops").stock,0);
  assert.equal(list.find(p=>p.slug==="astraea-star-hoops").stock,undefined);
});

test("invalid currency or price cannot claim available inventory", async () => {
  const m=await loadCatalogue([
    {slug:"croissant-dome-hoops",currency:"USD",price:15,stock:5},
    {slug:"corda-braided-rope-hoops",currency:"INR",price:-99,stock:10},
    {slug:"astraea-star-hoops",currency:"INR",price:949,stock:-1},
  ]);
  const list=await m.getProductsAsync();
  assert.equal(list.find(p=>p.slug==="croissant-dome-hoops").price,1199);
  for(const slug of ["croissant-dome-hoops","corda-braided-rope-hoops","astraea-star-hoops"]) {
    assert.equal(list.find(p=>p.slug===slug).stock,undefined);
  }
});

test("new WordPress products without reviewed photos and malformed rows remain hidden", async () => {
  const valid={slug:"new-wp-item",name:"New earring",currency:"INR",price:999,stock:3,
    description:"Published product",details:[],sizes:["One Size"],colors:["Gold-Tone"],
    categorySlug:"jewellery",subCategorySlug:"earrings",brandSlug:"bazzaro-joaillerie",imageTone:"cream"};
  const m=await loadCatalogue([valid,{...valid,slug:"bad/item"},{slug:"missing-description",currency:"INR",price:999},null]);
  const list=await m.getProductsAsync();
  assert.equal(list.length,23);
  assert(!list.some(p=>p.slug==="new-wp-item"));
  assert(!list.some(p=>p.slug==="bad/item"||p.slug==="missing-description"));
});

test("all 12 retired products remain absent even if stale WordPress feed reports stock", async () => {
  const rows=retired.map(slug=>({slug,name:"Retired item",description:"Retired",currency:"INR",price:600,stock:12,details:[],sizes:["One Size"],colors:["Ecru"],categorySlug:"canvas",subCategorySlug:"everyday",brandSlug:"bazzaro-studio",imageTone:"cream"}));
  assert.equal(rows.length,12);
  const m=await loadCatalogue(rows);
  const list=await m.getProductsAsync();
  assert.equal(list.length,23);
  for(const slug of retired) {
    assert(!list.some(p=>p.slug===slug));
    assert.equal(m.getProduct(slug),undefined);
    assert.equal(await m.getProductAsync(slug),undefined);
  }
  assert.equal(await m.getProductAsync("classic-canvas-tote"),undefined);
});
