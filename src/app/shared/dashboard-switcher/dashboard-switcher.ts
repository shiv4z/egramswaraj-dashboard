import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';

/** Segmented control at the top of both sidebars: Beneficiary ⇄ Panchayat dashboards. */
@Component({
  selector: 'app-dashboard-switcher',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="switch" aria-label="Dashboard type">
      @if (active() === 'panchayat') {
        <a routerLink="/beneficiary-dashboard" class="seg"><app-icon name="credit-card" [size]="14" /> Beneficiary</a>
        <a routerLink="/panchayat-dashboard" class="seg seg--on" aria-current="page">Panchayat Dashboard</a>
      } @else {
        <a routerLink="/beneficiary-dashboard" class="seg seg--on" aria-current="page">Beneficiary Dashboard</a>
        <a routerLink="/panchayat-dashboard" class="seg"><app-icon name="credit-card" [size]="14" /> Panchayat</a>
      }
    </nav>`,
  styles: `
    .switch { display: flex; align-items: center; gap: 8px; padding: 10px 2px 0; margin-bottom: 14px; }
    .seg {
      display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: 6px;
      color: #fff; text-decoration: none; font-size: 12.5px; font-weight: 600; white-space: nowrap;
      &:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    }
    .seg--on { background: var(--teal-500); box-shadow: 0 1px 4px rgba(0,0,0,.25); }`,
})
export class DashboardSwitcher {
  readonly active = input.required<'beneficiary' | 'panchayat'>();
}
