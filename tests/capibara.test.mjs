import test from 'node:test';
import assert from 'node:assert/strict';
import {safeLink,readPath,writePath} from '../src/components/Dashboard/CMS/contentUtils.js';
import {displayText} from '../src/utils/displayText.js';
test('normaliza enlaces GitHub y bloquea protocolos peligrosos',()=>{assert.equal(safeLink('github.com/demo/repo'),'https://github.com/demo/repo');assert.equal(safeLink('javascript:alert(1)'),'#');assert.equal(safeLink('//example.com'),'#');assert.equal(safeLink('file:///tmp/photo'),'#');});
test('actualización inmutable de datos',()=>{const old={projects:[{title:'A'}]};const next=writePath(old,['projects',0,'title'],'B');assert.equal(readPath(next,['projects',0,'title']),'B');assert.equal(old.projects[0].title,'A');});
test('nombres de tecnologías como texto',()=>{assert.equal(displayText([{name:'React',icon:'x'},{name:'Node'}]),'React · Node');});

test('bloquea controles internos y barras inversas',()=>{for(const code of [0,9,10,31,127,92]) assert.equal(safeLink('https://example.com/a'+String.fromCharCode(code)+'b'),'#');});
