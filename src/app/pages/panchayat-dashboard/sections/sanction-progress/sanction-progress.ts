import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { SanctionData } from '../../../../core/models';
import { Icon } from '../../../../shared/icon/icon';

type Scope = 'assets' | 'nonAssets';
type View = 'table' | 'cards' | 'graph';

@Component({
  selector: 'app-sanction-progress',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sanction-progress.html',
  styleUrl: './sanction-progress.scss',
})
export class SanctionProgressSection {
  readonly data = input.required<SanctionData>();

  protected readonly scope = signal<Scope>('assets');
  protected readonly view = signal<View>('graph');

  protected readonly scopes: { id: Scope; label: string }[] = [
    { id: 'assets', label: 'Assets' }, { id: 'nonAssets', label: 'Non-Assets' },
  ];
  protected readonly views: { id: View; label: string; icon: string }[] = [
    { id: 'table', label: 'Table', icon: 'table' },
    { id: 'cards', label: 'Cards', icon: 'grid' },
    { id: 'graph', label: 'Graph', icon: 'bar-chart' },
  ];

  protected readonly rows = computed(() => this.data().progress[this.scope()]);
  protected readonly axisMax = computed(() => Math.max(30, Math.ceil(Math.max(...this.rows().map(r => r.value)) / 10) * 10));
  protected readonly axis = computed(() => { const m = this.axisMax(); return [0, m / 3, (2 * m) / 3, m].map(Math.round); });
}
