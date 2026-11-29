import assert from 'node:assert/strict';
import test from 'node:test';
import { activeNavSection } from '../src/components/site/navbar-active-section.ts';

test('does not select a link while only the hero is visible', () => {
  assert.equal(activeNavSection('/', [
    { target: 'work', top: 900, bottom: 2500 },
    { target: 'about', top: 2600, bottom: 3400 },
    { target: 'contact', top: 6000, bottom: 6700 },
  ], 800, 88), null);
});

test('tracks the most visible section rather than the URL hash', () => {
  assert.equal(activeNavSection('/', [
    { target: 'work', top: -1200, bottom: 250 },
    { target: 'about', top: 250, bottom: 1100 },
  ], 800, 88), 'about');
  assert.equal(activeNavSection('/', [
    { target: 'work', top: -500, bottom: 1800 },
    { target: 'about', top: 1800, bottom: 2500 },
  ], 800, 88), 'work');
});

test('selects Contact when the footer is visible at the end of the page', () => {
  assert.equal(activeNavSection('/', [
    { target: 'work', top: -6000, bottom: -4000 },
    { target: 'about', top: -3500, bottom: -2700 },
    { target: 'contact', top: 220, bottom: 800 },
  ], 800, 88), 'contact');
});

test('clears the highlight in sections without a corresponding navigation link', () => {
  assert.equal(activeNavSection('/', [
    { target: 'about', top: -1000, bottom: 80 },
    { target: 'contact', top: 1800, bottom: 2500 },
  ], 800, 88), null);
});

test('uses the same visible-section rules at mobile viewport sizes', () => {
  assert.equal(activeNavSection('/', [
    { target: 'work', top: -1500, bottom: 180 },
    { target: 'about', top: 180, bottom: 1600 },
  ], 640, 88), 'about');
});

test('keeps only Work active on project and project-list pages', () => {
  for (const pathname of ['/work', '/work/', '/work/insutech-website-revamping']) {
    assert.equal(activeNavSection(pathname, [
      { target: 'contact', top: 100, bottom: 800 },
    ], 800, 88), 'work');
  }
  assert.equal(activeNavSection('/workshop', [], 800, 88), null);
});
