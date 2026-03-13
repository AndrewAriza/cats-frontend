import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { HlmButtonDirective } from '@ui/ui-button-helm';
import { HlmCardImports } from '@ui/ui-card-helm';
import { HlmBadgeDirective } from '@ui/ui-badge-helm';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [HlmButtonDirective, ...HlmCardImports, HlmBadgeDirective],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  readonly #authService = inject(AuthService);
  readonly #router      = inject(Router);

  readonly user = this.#authService.currentUser;

  logout(): void {
    this.#authService.logout();
    this.#router.navigate(['/auth/login']);
  }
}
