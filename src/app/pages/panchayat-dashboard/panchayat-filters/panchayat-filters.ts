import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { map, startWith } from 'rxjs';
import { DashboardDataService } from '../../../core/dashboard-data.service';
import { PanchayatFilters } from '../../../core/models';
import { DashboardSwitcher } from '../../../shared/dashboard-switcher/dashboard-switcher';
import { Icon } from '../../../shared/icon/icon';

@Component({
  selector: 'app-panchayat-filters',
  imports: [ReactiveFormsModule, Icon, DashboardSwitcher],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './panchayat-filters.html',
  styleUrl: './panchayat-filters.scss',
})
export class PanchayatFiltersPanel {
  private readonly fb = inject(FormBuilder);
  private readonly data = inject(DashboardDataService);

  readonly apply = output<PanchayatFilters>();

  protected readonly years = this.data.years;
  protected readonly states = this.data.states;

  protected readonly form = this.fb.nonNullable.group({
    year: '2025-2026',
    state: 'MP',
    district: '',
    block: '',
    gramPanchayat: '',
    bodyName: '',
    scheme: 'CFC' as 'CFC' | 'ALL',
  });

  private readonly value = toSignal(
    this.form.valueChanges.pipe(startWith(this.form.getRawValue()), map(() => this.form.getRawValue())),
    { requireSync: true },
  );

  protected districts = () => this.data.districtsOf(this.value().state);
  protected blocks = () => this.data.blocksOf(this.value().district);
  protected gramPanchayats = () => this.data.gramPanchayatsOf(this.value().block);

  protected onStateChange(): void { this.form.patchValue({ district: '', block: '', gramPanchayat: '' }); }
  protected onDistrictChange(): void { this.form.patchValue({ block: '', gramPanchayat: '' }); }
  protected onBlockChange(): void { this.form.patchValue({ gramPanchayat: '' }); }

  protected setScheme(s: 'CFC' | 'ALL'): void { this.form.patchValue({ scheme: s }); }

  protected submit(): void { this.apply.emit(this.form.getRawValue()); }
}
