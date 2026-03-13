import { Directive, computed, input } from '@angular/core';
import { hlm } from '../shared/hlm';

@Directive({
  selector: '[hlmBadge]',
  standalone: true,
  host: { '[class]': '_cls()' },
})
export class HlmBadgeDirective {
  readonly variant = input<'default' | 'secondary' | 'destructive' | 'outline'>('default');
  protected readonly _cls = computed(() => {
    const v = this.variant();
    return hlm(
      'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
      v === 'default' && 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
      v === 'secondary' && 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
      v === 'destructive' && 'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
      v === 'outline' && 'text-foreground',
    );
  });
}
