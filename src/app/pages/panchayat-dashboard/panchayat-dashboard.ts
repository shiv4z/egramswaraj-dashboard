import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DashboardDataService } from '../../core/dashboard-data.service';
import { PanchayatFilters } from '../../core/models';
import { DashboardShell } from '../../layout/dashboard-shell/dashboard-shell';
import { CollapsibleSection } from '../../shared/collapsible-section/collapsible-section';
import { PanchayatFiltersPanel } from './panchayat-filters/panchayat-filters';
import { ActivityOverviewSection } from './sections/activity-overview/activity-overview';
import { FundReceiptsSection } from './sections/fund-receipts/fund-receipts';
import { ProfileDetailsSection } from './sections/profile-details/profile-details';
import { SanctionProgressSection } from './sections/sanction-progress/sanction-progress';

const STATE_CODES: Record<string, string> = { MP: '23', UP: '09', RJ: '08', GJ: '24' };

@Component({
  selector: 'app-panchayat-dashboard',
  imports: [
    DashboardShell, PanchayatFiltersPanel, CollapsibleSection,
    ProfileDetailsSection, FundReceiptsSection, ActivityOverviewSection, SanctionProgressSection,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './panchayat-dashboard.html',
  styleUrl: './panchayat-dashboard.scss',
})
export class PanchayatDashboard {
  private readonly svc = inject(DashboardDataService);

  protected readonly filters = signal<PanchayatFilters>({
    year: '2025-2026', state: 'MP', district: '', block: '', gramPanchayat: '', bodyName: '', scheme: 'CFC',
  });
  protected readonly data = signal(this.svc.getPanchayatDashboard());
  protected readonly lastUpdated = '30-10-2026';

  /** Deepest selected geography decides the heading ("State Dashboard - …", "District Dashboard - …"). */
  protected readonly heading = computed(() => {
    const f = this.filters();
    const label = (list: { value: string; label: string }[], v: string) => list.find(o => o.value === v)?.label ?? v;
    if (f.gramPanchayat) {
      return { level: 'Gram Panchayat', name: label(this.svc.gramPanchayatsOf(f.block), f.gramPanchayat) };
    }
    if (f.block) { return { level: 'Block', name: label(this.svc.blocksOf(f.district), f.block) }; }
    if (f.district) { return { level: 'District', name: label(this.svc.districtsOf(f.state), f.district) }; }
    return { level: 'State', name: `${label(this.svc.states, f.state)} [${STATE_CODES[f.state] ?? '--'}]` };
  });

  protected readonly stateName = computed(() => this.svc.states.find(s => s.value === this.filters().state)?.label ?? '');
  protected readonly financialYear = computed(() => this.filters().year);

  protected onApply(f: PanchayatFilters): void {
    this.filters.set(f);
    this.data.set(this.svc.getPanchayatDashboard());
  }
}
