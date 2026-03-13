import { Component, input, output, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface AutocompleteItem { value: string; label: string; }

@Component({
  selector: 'hlm-autocomplete',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input type="text" [(ngModel)]="query" [placeholder]="placeholder()"
      class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
  `,
  host: { class: 'block w-full' },
})
export class HlmAutocompleteComponent {
  readonly items = input<AutocompleteItem[]>([]);
  readonly placeholder = input('Search…');
  readonly queryChange = output<string>();
  readonly itemSelect = output<AutocompleteItem>();

  private readonly _query = signal('');
  get query(): string { return this._query(); }
  set query(v: string) { this._query.set(v); this.queryChange.emit(v); }

  readonly visible = computed(() => {
    const q = this._query().toLowerCase().trim();
    return q ? this.items().filter(i => i.label.toLowerCase().includes(q)).slice(0, 8) : [];
  });
}
