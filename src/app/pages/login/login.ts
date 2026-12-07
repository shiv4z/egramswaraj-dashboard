import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { Emblem } from '../../shared/emblem/emblem';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, Icon, Emblem],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly showPassword = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  protected submit(): void {
    if (this.form.invalid) { return; }
    const { username, password } = this.form.getRawValue();
    if (this.auth.login(username, password)) {
      this.error.set(null);
      this.router.navigateByUrl('/panchayat-dashboard');
    } else {
      this.error.set('Invalid username or password. Please try again.');
    }
  }

  protected clear(): void {
    this.form.reset();
    this.error.set(null);
    this.showPassword.set(false);
  }
}
