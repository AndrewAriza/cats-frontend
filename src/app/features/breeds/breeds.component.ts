import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { BreedService } from '../../core/services/breed.service';
import { Breed, CatImage } from '../../core/models/breed.model';
import { HlmButtonDirective } from '@ui/ui-button-helm';
import { HlmCardImports } from '@ui/ui-card-helm';
import { HlmAlertImports } from '@ui/ui-alert-helm';
import { HlmLabelDirective } from '@ui/ui-label-helm';
import { HlmInputDirective } from '@ui/ui-input-helm';
import { HlmSelectComponent, SelectItem } from '@ui/ui-select-helm';
import { LucideAngularModule, Cat } from 'lucide-angular';

@Component({
  selector: 'app-breeds',
  standalone: true,
  imports: [
    HlmButtonDirective,
    ...HlmCardImports,
    ...HlmAlertImports,
    HlmLabelDirective,
    HlmInputDirective,
    HlmSelectComponent,
    LucideAngularModule,
  ],
  templateUrl: './breeds.component.html',
  styleUrl: './breeds.component.scss',
})
export class BreedsComponent implements OnInit {
  readonly #breedService = inject(BreedService);
  readonly #search$      = new Subject<string>();

  // ── Signals ──────────────────────────────────────────────────────────────
  readonly breeds         = signal<Breed[]>([]);
  readonly filteredBreeds = signal<Breed[]>([]);
  readonly selectedBreed  = signal<Breed | null>(null);
  readonly breedImages    = signal<CatImage[]>([]);
  readonly currentImg     = signal(0);
  readonly loading        = signal(false);
  readonly loadingImgs    = signal(false);
  readonly error          = signal('');

  readonly searchQuery     = signal('');

  // ── Computed ─────────────────────────────────────────────────────────────
  readonly selectedBreedId = signal('');

  readonly breedItems = computed<SelectItem[]>(() =>
    this.breeds().map((b) => ({ value: b.id, label: b.name }))
  );
  readonly currentImage = computed(() => this.breedImages().at(this.currentImg()));
  readonly hasPrev      = computed(() => this.currentImg() > 0);
  readonly hasNext      = computed(() => this.currentImg() < this.breedImages().length - 1);
  readonly imgCounter   = computed(() => `${this.currentImg() + 1} / ${this.breedImages().length}`);

  constructor() {
    this.#search$
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((q) => q.trim() ? this.#breedService.search(q) : this.#breedService.getAll()),
        takeUntilDestroyed()
      )
      .subscribe({
        next:  (b) => this.filteredBreeds.set(b),
        error: ()  => this.error.set('Search failed'),
      });
  }

  ngOnInit(): void {
    this.loading.set(true);
    this.#breedService.getAll().subscribe({
      next:  (b) => { this.breeds.set(b); this.filteredBreeds.set(b); this.loading.set(false); },
      error: ()  => { this.error.set('Failed to load breeds'); this.loading.set(false); },
    });
  }

  onSearchInput(q: string): void { this.searchQuery.set(q); this.#search$.next(q); }

  onSearchSubmit(): void {
    const q = this.searchQuery().trim();
    (q ? this.#breedService.search(q) : this.#breedService.getAll()).subscribe({
      next:  (b) => this.filteredBreeds.set(b),
      error: ()  => this.error.set('Search failed'),
    });
  }

  onBreedSelect(id: string): void {
    this.selectedBreedId.set(id);
    this.selectedBreed.set(this.breeds().find((b) => b.id === id) ?? null);
    this.currentImg.set(0);
    if (!id) return;
    this.loadingImgs.set(true);
    this.#breedService.getImagesByBreedId(id).subscribe({
      next:  (imgs) => { this.breedImages.set(imgs); this.loadingImgs.set(false); },
      error: ()     => this.loadingImgs.set(false),
    });
  }

  prevImg(): void { if (this.hasPrev()) this.currentImg.update((i) => i - 1); }
  nextImg(): void { if (this.hasNext()) this.currentImg.update((i) => i + 1); }
  dots():    number[] { return [1, 2, 3, 4, 5]; }
  readonly catIcon = Cat;
}
