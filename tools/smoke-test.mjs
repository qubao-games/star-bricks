import fs from "fs";
const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const els = {};
function el(id){ if(!els[id]) els[id]={id,textContent:"",innerHTML:"",style:{},value:"",classList:{toggle(){},add(){},remove(){}},
 getContext:()=>new Proxy({},{get:(t,k)=>k==="createRadialGradient"?()=>({addColorStop(){}}):()=>{}}),
 addEventListener(){},setPointerCapture(){},getBoundingClientRect:()=>({left:0,width:420})}; return els[id]; }
global.document={getElementById:el};
global.localStorage={_:{},getItem(k){return this._[k]||null},setItem(k,v){this._[k]=v}};
Object.defineProperty(global,"navigator",{value:{language:"zh-CN"}});
global.window=global; global.addEventListener=()=>{}; global.requestAnimationFrame=()=>{};
eval(script);
const g=window.__game; const assert=(c,m)=>{if(!c)throw new Error("FAIL "+m);console.log("ok",m)};
assert(g.state==="menu","menu loads");
g.start(); assert(g.state==="play"&&g.tut===0,"tutorial starts");
g.move(200); assert(g.tut===1,"tutorial step1 drag");
g.launch(); assert(g.tut===2,"tutorial step2 launch");
g.aim(); g.step(30); assert(g.score>0,"brick broken, score="+g.score);
assert(g.tut===-1,"tutorial completes");
g.step(60*20); console.log("after 20s sim: state="+g.state+" score="+g.score);
assert(["play","over"].includes(g.state),"game loop stable, no crash");
console.log("SMOKE PASS");
