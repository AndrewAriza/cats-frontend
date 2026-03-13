import { Directive, computed, input } from '@angular/core';
import { hlm } from '../shared/hlm';

@Directive({
  selector: '[hlmBtn]',
  standalone: true,
  host: { '[class]': '_cls()' },
})
export class HlmButtonDirective {
  readonly variant = input<'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'>('default');
  readonly size = input<'default' | 'sm' | 'lg' | 'icon'>('default');
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly _cls = computed(() => {
    const v = this.variant();
    const s = this.size();
    return hlm(
      'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      v === 'default' && 'bg-primary text-primary-foreground hover:bg-primary/90',
      v === 'destructive' && 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
      v === 'outline' && 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      v === 'secondary' && 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
      v === 'ghost' && 'hover:bg-accent hover:text-accent-foreground',
      v === 'link' && 'text-primary underline-offset-4 hover:underline',
      s === 'default' && 'h-10 px-4 py-2',
      s === 'sm' && 'h-9 rounded-md px-3',
      s === 'lg' && 'h-11 rounded-md px-8',
      s === 'icon' && 'h-10 w-10',
      this.userClass(),
    );
  });
}
