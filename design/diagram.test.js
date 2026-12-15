import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {test} from "node:test";
const read=name=>readFileSync(new URL(name,import.meta.url),"utf8");
const spec=JSON.parse(read("./diagram.json"));
const css=read("../tokens.css");
const value=token=>css.match(new RegExp(token+":\\s*([^;]+);"))?.[1].trim();
test("diagram aliases match canonical CUP-UI default CSS tokens",()=>{
 for(const r of Object.values(spec.roles))assert.equal(r.color,value(r.token));
 for(const t of [...Object.values(spec.spacing),...Object.values(spec.fonts)])assert.equal(t.value,16*Number.parseFloat(value(t.token)));
});
test("diagram contract defaults resolve and sizes increase",()=>{
 for(const [key,group] of Object.entries({size:"sizes",role:"roles",stroke:"strokes",font:"fonts",gap:"spacing"}))assert.ok(Object.hasOwn(spec[group],spec.defaults[key]));
 let width=0,height=0;
 for(const s of Object.values(spec.sizes)){assert.ok(s.width>width&&s.height>height);width=s.width;height=s.height;}
});
