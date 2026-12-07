import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { SchemeRow } from '../../../core/models';
import { Icon } from '../../../shared/icon/icon';
import { IndianNumberPipe } from '../../../shared/pipes/indian-number.pipe';

@Component({
  selector: 'app-scheme-table',
  imports: [Icon, IndianNumberPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scheme-table.html',
  styleUrl: './scheme-table.scss',
})
export class SchemeTable {
  readonly schemes = input.required<SchemeRow[]>();
  /** Multiplier applied when a single State / UT is selected. */
  readonly scale = input(1);

  protected readonly query = signal('');

  protected readonly rows = computed(() => {
    const q = this.query().trim().toLowerCase();
    const max = Math.max(...this.schemes().map(s => s.beneficiaries));
    return this.schemes()
      .filter(s => !q || s.name.toLowerCase().includes(q))
      .map(s => ({
        ...s,
        beneficiaries: Math.round(s.beneficiaries * this.scale()),
        barPct: (s.beneficiaries / max) * 100,
      }));
  });
  protected readonly total = computed(() => this.schemes().length);

  protected onInput(e: Event): void { this.query.set((e.target as HTMLInputElement).value); }
}
