import { ChangeDetectionStrategy, Component, computed, inject, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { map, startWith } from 'rxjs';
import { DashboardDataService } from '../../../core/dashboard-data.service';
import { DashboardSwitcher } from '../../../shared/dashboard-switcher/dashboard-switcher';
import { Icon } from '../../../shared/icon/icon';

export interface BeneficiaryFilters { year: string; ministry: string; scheme: string; }

@Component({
  selector: 'app-beneficiary-filters',
  imports: [ReactiveFormsModule, Icon, DashboardSwitcher],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './beneficiary-filters.html',
  styleUrl: './beneficiary-filters.scss',
})
export class BeneficiaryFiltersPanel {
  private readonly fb = inject(FormBuilder);
  private readonly svc = inject(DashboardDataService);

  readonly apply = output<BeneficiaryFilters>();

  protected readonly years = this.svc.years;
  protected readonly ministries = this.svc.ministries;

  protected readonly form = this.fb.nonNullable.group({ year: '2025-2026', ministry: 'all', scheme: 'all' });

  private readonly value = toSignal(
    this.form.valueChanges.pipe(startWith(this.form.getRawValue()), map(() => this.form.getRawValue())),
    { requireSync: true },
  );
  protected readonly schemes = computed(() => this.svc.schemeOptionsFor(this.value().ministry));

  protected onMinistryChange(): void { this.form.patchValue({ scheme: 'all' }); }
  protected submit(): void { this.apply.emit(this.form.getRawValue()); }
}
