import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {dayNumbers,documentHTML,localize,meta,schema,url} from "../js/site.js";

const get=id=>JSON.parse(readFileSync(new URL(`../clients/${id}.json`,import.meta.url)));
const ids=JSON.parse(readFileSync(new URL("../clients/index.json",import.meta.url))).map(x=>x.id);
const live=()=>({...get("qahwa-house"),sample:false,site_url:"https://example.com/cafe"});

test("day names turn into weekdays, including ranges over the weekend",()=>{
 assert.deepEqual(dayNumbers("Saturday – Thursday"),[6,0,1,2,3,4]);
 assert.deepEqual(dayNumbers("Friday"),[5]);
 assert.deepEqual(dayNumbers("Mon, Wed & Fri"),[1,3,5]);
 assert.equal(dayNumbers("Every day").length,7);
 assert.deepEqual(dayNumbers("Ramadan"),[]);
});
test("every sample has a complete Arabic version",()=>{
 for(const id of ids){const c=get(id);
  for(const k of ["highlights","services","hours"])assert.equal(c.ar[k].length,c[k].length,`${id} ${k}`);
  const h=documentHTML(c,{lang:"ar"});assert.match(h,/<html lang="ar" dir="rtl">/);assert.ok(h.includes(c.ar.name));}
});
test("missing Arabic falls back to English",()=>{
 const c=get("qahwa-house");c.ar={name:"بيت القهوة",services:[{name:"x"}]};
 const a=localize(c,"ar");assert.equal(a.name,"بيت القهوة");assert.equal(a.about,c.about);assert.equal(a.services.length,c.services.length);
});
test("samples are hidden from Google and carry no business details for it",()=>{
 for(const id of ids){const h=documentHTML(get(id));assert.match(h,/noindex/);assert.doesNotMatch(h,/ld\+json/);assert.match(h,/not real/)}
});
test("a live client gets canonical, language links and schema",()=>{
 const h=documentHTML(live(),{lang:"ar"});
 assert.match(h,/rel="canonical" href="https:\/\/example.com\/cafe\/ar\/"/);assert.match(h,/hreflang="en" href="https:\/\/example.com\/cafe\/"/);
 assert.doesNotMatch(h,/noindex/);
 const s=schema(live());assert.equal(s["@type"],"CafeOrCoffeeShop");assert.equal(s.address.addressCountry,"OM");
 assert.deepEqual(s.openingHoursSpecification[1],{"@type":"OpeningHoursSpecification",dayOfWeek:["Friday"],opens:"14:00",closes:"23:30"});
 const g=schema({...get("al-waha-auto"),sample:false});assert.equal(g.openingHoursSpecification.length,1,"closed days are left out");
});
test("descriptions stay short",()=>{for(const id of ids)for(const l of ["en","ar"]){const m=meta(get(id),l);assert.ok(m.description.length<=158&&m.title.length<=65)}});
test("client text can't become HTML or script",()=>{
 const x='</script><img src=x onerror=alert(1)>"';
 const h=documentHTML({...live(),name:x,about:x,maps_url:"javascript:alert(1)",image:x,art:"constructor",theme:{bg:"red;}",font_head:"a;b"},ar:null});
 assert.doesNotMatch(h,/<img/);assert.doesNotMatch(h,/javascript:/);assert.doesNotMatch(h,/red;/);
 assert.equal(url("http://a.com"),"");
});
