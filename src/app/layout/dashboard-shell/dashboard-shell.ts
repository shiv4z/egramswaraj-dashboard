import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GovFooter } from '../../shared/gov-footer/gov-footer';
import { GovHeader } from '../../shared/gov-header/gov-header';

/**
 * Page chrome shared by both dashboards.
 *   <app-dashboard-shell>
 *     <app-xyz-filters sidebar />   ← projected into the left glass sidebar
 *     …main content…
 *   </app-dashboard-shell>
 */
@Component({
  selector: 'app-dashboard-shell',
  imports: [GovHeader, GovFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-gov-header />
    <main class="body">
      <aside class="body__sidebar glass-panel" aria-label="Filters"><ng-content select="[sidebar]" /></aside>
      <section class="body__content"><ng-content /></section>
    </main>
    <app-gov-footer />`,
  styleUrl: './dashboard-shell.scss',
})
export class DashboardShell {}
