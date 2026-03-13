import { Component, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { HlmButtonDirective } from '@ui/ui-button-helm';
import { HlmInputDirective } from '@ui/ui-input-helm';
import { HlmCardImports } from '@ui/ui-card-helm';
import { HlmAlertImports } from '@ui/ui-alert-helm';
import { HlmLabelDirective } from '@ui/ui-label-helm';
import { toast } from '@ui/ui-sonner-helm';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    HlmButtonDirective,
    HlmInputDirective,
    ...HlmCardImports,
    ...HlmAlertImports,
    HlmLabelDirective,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  readonly #fb          = inject(FormBuilder);
  readonly #authService = inject(AuthService);
  readonly #router      = inject(Router);

  readonly form = this.#fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  readonly loading      = signal(false);
  readonly error        = signal('');
  readonly showPassword = signal(false);

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');

    const { email, password } = this.form.value;
    this.#authService.login({ email: email!, password: password! }).subscribe({
      next: () => {
        toast.success('Welcome back!', { description: 'Redirecting to home…' });
        setTimeout(() => this.#router.navigate(['/breeds']), 1200);
      },
      error: (e: { error?: { error?: string } }) => {
        this.error.set(e?.error?.error ?? 'Login failed');
        this.loading.set(false);
      },
    });
  }

  get email()    { return this.form.get('email');    }
  get password() { return this.form.get('password'); }
}
