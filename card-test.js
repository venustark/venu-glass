const assert=require('node:assert/strict');
global.window=global;
global.HTMLElement=class{attachShadow(){this.shadowRoot={};this.isConnected=true}};
const tags={};global.customElements={define(k,v){tags[k]=v},get(k){return tags[k]}};
require('./dist/venu-glass.js');
const {tile,catalog,detect,resolve}=VenuGlassKit;
assert.equal(detect('sensor.roof_solar_power'),15);
assert.equal(resolve(63,'111'),'On');
assert.equal(resolve(63,'0'),'Idle');
assert.equal(resolve(178,'28'),'Live');
assert.equal(resolve(15,'unknown'),'Unavailable');
assert(!tile(15,'Idle').includes('<animate'));
assert(!tile(15,'Producing','lift','','',true).includes('<animate'));
assert(!tile(15,'Producing','lift','<img onerror=bad>').includes('<img'));
assert.equal(catalog.length,308);
async function check(){
const samples=process.argv[2]?JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')):[
[3,0].map((v,j)=>({state:String(v),last_changed:new Date(Date.now()-3600000*j).toISOString()})),
[{state:'240',last_changed:new Date().toISOString()}],[{state:'91',last_changed:new Date().toISOString()}]];
for(let i=0;i<3;i++){
let d=new tags['venu-glass'](),entity='sensor.test',records=samples[i],calls=0;
d.setConfig({entity,history:true,wave:true,icon:['solar-panel','grid-voltage','smart-plug'][i]});
d.hass={states:{[entity]:{state:records[0].state,attributes:{unit_of_measurement:i===1?'V':'W'}}},async callApi(method,url){assert.equal(method,'GET');assert(url.includes('filter_entity_id=sensor.test'));calls++;return [records.slice().reverse()]}};
await new Promise(r=>setImmediate(r));assert.equal(calls,1);assert(d.shadowRoot.innerHTML.includes('class="chart"'));assert(d.shadowRoot.innerHTML.includes(records[0].state+' '));assert(!d.shadowRoot.innerHTML.includes('<button'));d.disconnectedCallback();
}
console.log('Read-only rendering and history checks passed')
}
check().catch(e=>{console.error(e);process.exitCode=1});
