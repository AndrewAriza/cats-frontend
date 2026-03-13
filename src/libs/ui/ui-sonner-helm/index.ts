import { Component, input } from '@angular/core';
import { NgxSonnerToaster, toast } from 'ngx-sonner';
import type { Position } from 'ngx-sonner';

export { toast };

@Component({
  selector: 'hlm-toaster',
  standalone: true,
  imports: [NgxSonnerToaster],
  template: `
    <ngx-sonner-toaster
      [invert]="invert()"
      [theme]="theme()"
      [position]="position()"
      [richColors]="richColors()"
      [expand]="expand()"
      [duration]="duration()"
      [visibleToasts]="visibleToasts()"
      [closeButton]="closeButton()"
    />
  `,
})
export class HlmToasterComponent {
  readonly invert        = input(false);
  readonly theme         = input<'light' | 'dark' | 'system'>('system');
  readonly position      = input<Position>('bottom-right');
  readonly richColors    = input(false);
  readonly expand        = input(false);
  readonly duration      = input(4000);
  readonly visibleToasts = input(3);
  readonly closeButton   = input(false);
}

export const HlmToasterImports = [HlmToasterComponent] as const;
