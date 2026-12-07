import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DashboardDataService } from '../../core/dashboard-data.service';
import { DashboardShell } from '../../layout/dashboard-shell/dashboard-shell';
import { Icon } from '../../shared/icon/icon';
import { IndianNumberPipe } from '../../shared/pipes/indian-number.pipe';
import { BeneficiaryFiltersPanel } from './beneficiary-filters/beneficiary-filters';
import { IndiaMap } from './india-map/india-map';
import { SchemeTable } from './scheme-table/scheme-table';

@Component({
  selector: 'app-beneficiary-dashboard',
  imports: [DashboardShell, BeneficiaryFiltersPanel, IndiaMap, SchemeTable, Icon, IndianNumberPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './beneficiary-dashboard.html',
  styleUrl: './beneficiary-dashboard.scss',
})
export class BeneficiaryDashboard {
  private readonly svc = inject(DashboardDataService);

  protected readonly tiles = this.svc.stateTiles;
  protected readonly buckets = this.svc.assetBuckets;
  protected readonly schemes = this.svc.schemes;

  protected readonly selectedCode = signal<string | null>(null);

  private readonly selectedTile = computed(() => this.tiles.find(t => t.code === this.selectedCode()) ?? null);

  protected readonly summary = computed(() => {
    const t = this.selectedTile();
    const n = this.svc.nationalSummary;
    return t
      ? { title: t.name, sub: 'State / UT summary', assets: t.assets, expenditure: t.expenditureLakh, gps: t.gramPanchayats, ers: t.elected }
      : { title: 'All India', sub: 'National-level consolidated summary', assets: n.assets, expenditure: n.expenditureLakh, gps: n.gramPanchayats, ers: n.elected };
  });

  protected readonly scale = computed(() => {
    const t = this.selectedTile();
    return t ? t.assets / this.svc.nationalSummary.assets : 1;
  });

  protected toggle(code: string): void { this.selectedCode.update(c => (c === code ? null : code)); }
  protected reset(): void { this.selectedCode.set(null); }
}
