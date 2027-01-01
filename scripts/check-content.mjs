import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import ts from 'typescript';
import {runInNewContext} from 'node:vm';
function load(name,imports={}) {
 const exports={};const file=readFileSync('app/'+name+'.ts','utf8');
 runInNewContext(ts.transpileModule(file,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,
 {exports,require:(id)=>{assert.ok(imports[id],id);return imports[id]}});
 return exports;
}
const projectData=load('projects');
const data=load('content',{'./projects':projectData});
const {projects,lessons}=projectData;
const ids=new Set(projects.map(p=>p.id));
assert.equal(ids.size,projects.length);
for(const p of projects){
 assert.ok(existsSync('public'+p.image),p.image);
 assert.ok(lessons[p.id]?.length,p.id);
 assert.equal(new URL(p.repo).protocol,'https:');
 if(p.demo)assert.equal(new URL(p.demo).protocol,'https:');
 for(const extra of data.projectExtras[p.id]??[])assert.ok(existsSync('public/projects/'+extra.image+'.webp'),extra.image);
}
for(const memory of [...data.memories,...data.eventSites]){
 assert.ok(existsSync('public/projects/'+memory.image+'.webp'),memory.image);
 assert.ok(data.memoryDimensions[memory.image]?.every(n=>n>0));
 if(memory.project)assert.ok(ids.has(memory.project));
}
assert.equal(new Set(data.galleryOrder.map(p=>p.id)).size,projects.length);
assert.ok(data.skillGroups.some(g=>g.items.includes('Astro')));
console.log('Content validation passed: project IDs, visual assets, HTTPS links and Astro skill.');
