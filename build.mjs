import { createDecipheriv } from 'node:crypto'; import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const k = (process.env.BUILD_KEY || '').trim(); if (!/^[0-9a-f]{64}$/.test(k)) { console.error('Немає змінної BUILD_KEY'); process.exit(1); }
const b = readFileSync('w.bin'), d = createDecipheriv('aes-256-gcm', Buffer.from(k, 'hex'), b.subarray(0, 12)); d.setAuthTag(b.subarray(-16));
mkdirSync('dist', { recursive: true }); writeFileSync('dist/worker.js', Buffer.concat([d.update(b.subarray(12, -16)), d.final()])); console.log('готово');
