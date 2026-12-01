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

const contentSource = readFileSync(new URL('../src/content.ts', import.meta.url), 'utf8');
const navbarSource = readFileSync(new URL('../src/components/Navbar.tsx', import.meta.url), 'utf8');
const projectsSource = readFileSync(new URL('../src/components/Projects.tsx', import.meta.url), 'utf8');
const experienceSource = readFileSync(new URL('../src/components/Experience.tsx', import.meta.url), 'utf8');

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
  assert.match(source, /sheldonlikescats@gmail\.com/);
  assert.doesNotMatch(source, /ebscream4me@gmail\.com/);
  assert.doesNotMatch(source, /href=\{`tel:/);
  assert.doesNotMatch(source, /09\d{2}-?\d{3}-?\d{3}/);
});

test('presents Lodestar without the three removed archive projects', () => {
  assert.match(source, /Lodestar/);
  for (const removedId of ['self-kvm', 'stock-tracker', 'edge-ai-map']) {
    assert.doesNotMatch(contentSource, new RegExp(`id: '${removedId}'`));
  }
});

test('provides a labelled language control in the destination language', () => {
  assert.match(navbarSource, /i18n\.changeLanguage\(targetLanguage\)/);
  assert.match(navbarSource, /lang=\{targetLanguage === 'zh' \? 'zh-Hant' : 'en'\}/);
  assert.match(navbarSource, /繁體中文/);
  assert.match(navbarSource, /English/);
});

test('uses the verified source data for both portfolio groups and offers expandable architecture', () => {
  assert.match(projectsSource, /featuredProjects\.map/);
  assert.match(projectsSource, /productProjects\.map/);
  assert.match(projectsSource, /<details className="case-detail">/);
  assert.match(projectsSource, /t\(architectureKey\)/);
});

test('preserves all four employment roles and recorded dates', () => {
  for (const role of ['manager', 'am', 'sse', 'se']) {
    assert.match(experienceSource, new RegExp(`titleKey: 'jobTitle_${role}'`));
  }
  for (const date of ['2021-07', '2017-11', '2013-11']) {
    assert.match(experienceSource, new RegExp(date));
  }
});

test('leads with the owned product case and avoids links to private repositories', () => {
  const featured = contentSource.slice(contentSource.indexOf('featuredProjects'), contentSource.indexOf('productProjects'));
  assert.ok(featured.indexOf("id: 'guardian-halo'") < featured.indexOf("id: 'automotive-experience'"));
  assert.doesNotMatch(contentSource, /github\.com\/SheldonChangL\/(JetBook|ai-requirements-factory)/);
  assert.match(projectsSource, /linkLabelKey/);
});
