import { Component, Directive, computed, input, model, output } from '@angular/core';
import { BrnSelectImports } from '@spartan-ng/brain/select';
import { hlm } from '../shared/hlm';

export type SelectItem = { value: string; label: string };

// ── Trigger ──────────────────────────────────────────────────────────────────

@Directive({
  selector: '[hlmSelectTrigger]',
  standalone: true,
  host: {
    class: 'flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  },
})
export class HlmSelectTriggerDirective {}

// ── Content ───────────────────────────────────────────────────────────────────

@Directive({
  selector: '[hlmSelectContent]',
  standalone: true,
  host: {
    class: 'relative z-50 min-w-32 overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md animate-in fade-in-80 p-1',
  },
})
export class HlmSelectContentDirective {}

// ── Option ────────────────────────────────────────────────────────────────────

@Directive({
  selector: '[hlmOption]',
  standalone: true,
  host: {
    class: 'relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
  },
})
export class HlmOptionDirective {}

// ── Convenience wrapper (keeps the existing [items] API) ─────────────────────

@Component({
  selector: 'hlm-select',
  standalone: true,
  imports: [BrnSelectImports, HlmSelectTriggerDirective, HlmSelectContentDirective, HlmOptionDirective],
  template: `
    <brn-select
      [placeholder]="placeholder()"
      [value]="value()"
      (valueChange)="value.set($event); valueChange.emit($event)"
    >
      <button type="button" brnSelectTrigger hlmSelectTrigger class="w-full">
        <brn-select-value class="truncate" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="ml-auto h-4 w-4 shrink-0 opacity-50"
          fill="none" viewBox="0 0 24 24"
          stroke="currentColor" stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <brn-select-content hlmSelectContent>
        @for (item of items(); track item.value) {
          <div brnOption hlmOption [value]="item.value">
            {{ item.label }}
          </div>
        }
      </brn-select-content>
    </brn-select>
  `,
  host: { class: 'block w-full' },
})
export class HlmSelectComponent {
  readonly value = model('');
  readonly placeholder = input('Select…');
  readonly items = input<SelectItem[]>([]);
  readonly valueChange = output<string>();
}
