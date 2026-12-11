/**
 * Hardlight components are CSS classes (components/bundle.css, prefixed `hl-`) with an optional
 * behaviour layer (components/bundle.js) on `window.Hardlight`. Every component renders from markup
 * alone; call a function, or `Hardlight.init()`, to add behaviour and keyboard support.
 * The `<Name>Props` interfaces are the options each function takes, not React props.
 */

export type Tone = 'run' | 'done' | 'wait' | 'fail' | 'idle' | 'info';

/** button.hl-switch[role=switch][aria-checked]. Fires `hl-change` with { checked }. */
export interface SwitchHandle { set(on: boolean): void; readonly checked: boolean }

/** .hl-seg[role=radiogroup] with button.hl-seg__opt[role=radio][data-value]. */
export interface SegmentedProps { onChange?(value: string, index: number): void }
export interface SegmentedHandle { set(value: string, fire?: boolean): void; readonly value: string }

/** .hl-tabs[role=tablist] with button.hl-tab[role=tab][aria-controls]. */
export interface TabsProps { onChange?(tab: HTMLElement, index: number): void }

/** Trigger with aria-haspopup="menu" and aria-controls; .hl-menu[role=menu] of .hl-menu__item. */
export interface MenuProps { align?: 'start' | 'end'; onSelect?(item: HTMLElement): void }

export interface ToastProps {
  tone?: Exclude<Tone, 'idle'>;
  /** Label of an action button, such as "Undo". */
  action?: string;
  onAction?(): void;
  /** Milliseconds before it leaves. 0 keeps it until dismissed. Default 5000, or 8000 when action is set; pauses on hover and focus. */
  ms?: number;
}

/** .hl-meter. Also reads data-max, data-value, data-warn and data-cells. */
export interface MeterProps {
  max?: number; value?: number;
  /** Fraction at which the meter turns amber. Default 0.8. */
  warnAt?: number;
  cells?: number;
  format?(value: number, max: number): string;
  onChange?(value: number, fraction: number): void;
}
export interface MeterHandle { set(value: number): void; readonly value: number; readonly max: number }

/** .hl-scan[role=progressbar], with i.hl-scan__fill for known progress. */
export interface ScanHandle { set(fraction: number): void; sweep(): void }

export interface StreamProps { speed?: number; onDone?(): void }

export interface ThemeApi {
  /** 'glass' is the dark theme, 'frost' the light one; 'system' follows the device and keeps following it. */
  set(mode: 'glass' | 'frost' | 'system'): void;
  get(): 'glass' | 'frost';
  toggle(): void;
}

export interface HardlightApi {
  theme: ThemeApi;
  readonly iconNames: string[];
  reducedMotion(el?: Element): boolean;
  icons(): void;
  icon(name: string, size?: 12 | 16 | 20): string;
  init(scope?: ParentNode): unknown[];
  closePopups(returnFocus?: boolean): void;
  switch(el: HTMLElement, onChange?: (checked: boolean, el: HTMLElement) => void): SwitchHandle;
  segmented(el: HTMLElement, props?: SegmentedProps): SegmentedHandle;
  tabs(el: HTMLElement, props?: TabsProps): { select(index: number): void };
  menu(trigger: HTMLElement, menu: HTMLElement, props?: MenuProps): { open(): void; close(returnFocus?: boolean): void };
  tooltips(): void;
  toast(message: string, props?: ToastProps): () => void;
  meter(el: HTMLElement, props?: MeterProps): MeterHandle;
  scan(el: HTMLElement): ScanHandle;
  scanline(el: HTMLElement): ScanHandle;
  /** Flash a slab's edge and trace its seam outward. No-op under reduced motion. */
  ignite(el: HTMLElement): void;
  stream(el: HTMLElement, text: string, props?: StreamProps): { stop(): void };
}

declare global { interface Window { Hardlight: HardlightApi } }
