import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '../src/themes/ThemeProvider';

const html = document.documentElement;
const root = createRoot(document.querySelector('main'));

let child;
async function check(mode, background, focus) {
  // Wait for the provider effect on the same page, not a new document per mode.
  await new Promise((resolve) => {
    const observer = new MutationObserver(() => {
      if (html.dataset.theme !== mode) return;
      observer.disconnect();
      resolve();
    });
    observer.observe(html, { attributeFilter: ['data-theme'] });
    root.render(<ThemeProvider mode={mode}>Theme check</ThemeProvider>);
  });
  const current = document.querySelector('main').firstChild;
  if (!current || (child && child !== current))
    throw new Error('Theme child remounted');
  child = current;
  const style = getComputedStyle(html);
  const canvas = style.backgroundColor;
  const token = style.getPropertyValue('--mondrian-focus').trim();
  document.querySelector('pre').textContent += `${mode}: ${canvas} ${token}\n`;
  if (canvas !== background || token !== focus) throw new Error(mode);
}

async function run() {
  await check('light', 'rgb(255, 255, 255)', '#0D47A1');
  await check('dark', 'rgb(0, 0, 0)', '#FFDE03');
  await check('light', 'rgb(255, 255, 255)', '#0D47A1');
  html.dataset.result = 'passed';
}
run();
