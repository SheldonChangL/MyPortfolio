import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = [
  'src/i18n.ts',
  'src/content.ts',
  'src/components/About.tsx',
  'src/components/Experience.tsx',
  'src/components/Hero.tsx',
  'src/components/Projects.tsx',
].map((file) => {
  try {
    return readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  } catch {
    return '';
  }
}).join('\n');

test('keeps the verified manager title and promotion date', () => {
  assert.match(source, /Software Engineering Manager/);
  assert.match(source, /2026-07/);
});

test('preserves every original portfolio project', () => {
  for (const project of [
    'Bentley Rear Seat Entertainment System',
    'Korean Ready',
    'VigorPlus App',
    'Home Asset Keeper',
    'My Portfolio Website',
  ]) {
    assert.match(source, new RegExp(project));
  }
});

test('preserves the three AMI projects', () => {
  for (const project of [
    'Internal Conference System Development',
    'Android BSP Development for Hardware Vendors',
    'Internal Diagnostic App',
  ]) {
    assert.match(source, new RegExp(project));
  }
});

test('shows email while keeping the phone number out of rendered contact data', () => {
  assert.match(source, /ebscream4me@gmail\.com/);
  assert.match(source, /Phone intentionally not rendered/);
  assert.doesNotMatch(source, /href=\{`tel:/);
});
