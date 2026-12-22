import type { ComponentType, ReactNode } from 'react';

/** A number control, shown as a slider. */
export interface Range {
  min: number;
  max: number;
  step?: number;
  /** Starting value. */
  value: number;
}
export type Value = string | boolean | number;
export type Values = Record<string, Value>;

/**
 * Playground controls, by prop name:
 *  - array of strings → select (first item is the default)
 *  - boolean → switch
 *  - string → text field
 *  - {@link Range} → slider
 * The special key `motion: true` adds a "Motion" switch that maps to `reducedMotion`.
 */
export type Controls = Record<string, readonly string[] | boolean | string | Range>;

/** How to print the code for the current settings. By default it is the page's main component with the changed props. */
export interface Snippet {
  /** Component the controls apply to, when it is not the page's main one. */
  name?: string;
  /** Attributes that are always printed, one per line, e.g. `aria-label="Region"`. */
  attrs?: string;
  /** Defaults the props table does not know, such as those inherited from Radix. */
  defaults?: Record<string, string>;
  /** Children, when they are not a control. */
  children?: string;
  /** Puts the element inside its parents, e.g. a Dialog and its trigger. */
  wrap?: (element: string) => string;
}

export interface Playground {
  controls: Controls;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- each demo narrows its own props
  render: (props: any) => ReactNode;
  /** Pass a function when the code is not JSX, like `toast()`. */
  code?: Snippet | ((props: Values) => string);
}

export interface Example {
  title: string;
  description?: string;
  render: () => ReactNode;
}

export interface DemoModule {
  default: ComponentType;
  playground?: Playground;
  examples?: Example[];
}
