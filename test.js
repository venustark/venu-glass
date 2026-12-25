const fs=require('fs'),assert=require('assert');
global.window=global;global.HTMLElement=class{};global.customElements={get(){},define(){}};
require('./dist/venu-glass.js');
const {catalog,slug,art,tile,resolve}=VenuGlassKit;
assert.equal(new Set(catalog.map(x=>slug(x[0]))).size,catalog.length);
assert.equal(resolve(15,'0'),'Idle');assert.equal(resolve(15,'400'),'Producing');assert.equal(resolve(15,'unavailable'),'Unavailable');
let count=0;
for(const [i,[name,states]] of catalog.entries())for(const s of states){
const t=tile(i,s);assert(!/NaN|undefined/.test(t));count++;
if(process.argv.includes('--xml'))console.log(art(i,s))}
console.error(count+' states passed');
const kit=fs.readFileSync('dist/venu-glass.js','utf8');
const html=fs.readFileSync('template.txt','utf8').replace('/*KIT*/',()=>kit);
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1]);
fs.writeFileSync('Venu-Glass-1.0.html',html);

