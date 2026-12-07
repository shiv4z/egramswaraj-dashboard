import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ActivityOverview } from '../../../../core/models';
import { Icon } from '../../../../shared/icon/icon';

@Component({
  selector: 'app-activity-overview',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './activity-overview.html',
  styleUrl: './activity-overview.scss',
})
export class ActivityOverviewSection {
  readonly data = input.required<ActivityOverview>();

  protected readonly segments = computed(() => {
    const d = this.data();
    const total = d.assetSplit.reduce((s, x) => s + x.value, 0) || 1;
    return d.assetSplit.map(x => ({ ...x, pct: (x.value / total) * 100 }));
  });
}
