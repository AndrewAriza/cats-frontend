import { Directive, computed, input } from '@angular/core';
import { hlm } from '../shared/hlm';

@Directive({
  selector: '[hlmAlert]',
  standalone: true,
  host: { '[class]': '_cls()' },
})
export class HlmAlertDirective {
  readonly variant = input<'default' | 'destructive'>('default');
  protected readonly _cls = computed(() =>
    hlm(
      'relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground',
      this.variant() === 'destructive' ? 'border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive' : 'bg-background text-foreground',
    )
  );
}

@Directive({ selector: '[hlmAlertTitle]', standalone: true, host: { class: 'mb-1 font-medium leading-none tracking-tight' } })
export class HlmAlertTitleDirective {}

@Directive({ selector: '[hlmAlertDescription]', standalone: true, host: { class: 'text-sm [&_p]:leading-relaxed' } })
export class HlmAlertDescriptionDirective {}

export const HlmAlertImports = [
  HlmAlertDirective,
  HlmAlertTitleDirective,
  HlmAlertDescriptionDirective,
];
