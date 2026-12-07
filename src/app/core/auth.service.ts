import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'egs.session';

/** Demo credentials taken from the filled login state in the Figma design. */
const DEMO_USER = 'pr-cag-mgr';
const DEMO_PASS = 'password123';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly user = signal<string | null>(this.restore());
  readonly isLoggedIn = computed(() => this.user() !== null);

  login(username: string, password: string): boolean {
    if (username.trim() === DEMO_USER && password === DEMO_PASS) {
      this.user.set(username.trim());
      try { sessionStorage.setItem(STORAGE_KEY, username.trim()); } catch { /* storage unavailable */ }
      return true;
    }
    return false;
  }

  logout(): void {
    this.user.set(null);
    try { sessionStorage.removeItem(STORAGE_KEY); } catch { /* storage unavailable */ }
  }

  private restore(): string | null {
    try { return sessionStorage.getItem(STORAGE_KEY); } catch { return null; }
  }
}
