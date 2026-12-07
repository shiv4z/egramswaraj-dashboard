import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { Emblem } from '../emblem/emblem';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-gov-header',
  imports: [Icon, Emblem],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './gov-header.html',
  styleUrl: './gov-header.scss',
})
export class GovHeader {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly time = signal(this.now());

  constructor() {
    const id = setInterval(() => this.time.set(this.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  private now(): string {
    return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
}
