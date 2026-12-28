import type * as React from 'react';
import type * as Components from '../components';

type Public = typeof Components;
type StylingKeys<P> = P extends unknown
  ? Extract<keyof P, 'className' | 'style'>
  : never;
type StylingLeaks = {
  [K in keyof Public]: Public[K] extends React.JSXElementConstructor<infer P>
    ? StylingKeys<P> extends never
      ? never
      : K
    : never;
}[keyof Public];

test('public components expose neither className nor style', () => {
  const noLeaks: Record<StylingLeaks, never> = {};
  expect(noLeaks).toEqual({});
});
