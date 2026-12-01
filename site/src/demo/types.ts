/** Product examples in display order; speed comparisons live separately. */
export const DEMO_TABS = ['image', 'calcium'] as const;
export type DemoTabKey = (typeof DEMO_TABS)[number];

/** fib tab implementations — the loop/recursive boundary pair. */
export type FibMode = 'iter' | 'tree';
