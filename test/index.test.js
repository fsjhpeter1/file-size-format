import test from 'node:test'; import assert from 'node:assert/strict';
import {formatBytes,parseSize,transferSeconds,formatDuration} from '../src/index.js';
test('binary formatting',()=>{assert.equal(formatBytes(1536),'1.5 KiB');assert.equal(formatBytes(512),'512 B');});
test('decimal formatting',()=>assert.equal(formatBytes(1500,{binary:false}),'1.5 kB'));
test('parse sizes',()=>{assert.equal(parseSize('1.5 GB'),1500000000);assert.equal(parseSize('512 MiB'),512*1024*1024);assert.throws(()=>parseSize('big'),RangeError);});
test('transfer time',()=>assert.equal(transferSeconds(12.5e6,100),1));
test('duration text',()=>{assert.equal(formatDuration(45),'45 秒');assert.equal(formatDuration(125),'2 分 5 秒');});
