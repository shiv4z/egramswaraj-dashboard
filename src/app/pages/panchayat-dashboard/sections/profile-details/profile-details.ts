import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ProfileDetails } from '../../../../core/models';
import { DonutChart } from '../../../../shared/donut-chart/donut-chart';
import { Icon } from '../../../../shared/icon/icon';
import { IndianNumberPipe } from '../../../../shared/pipes/indian-number.pipe';

@Component({
  selector: 'app-profile-details',
  imports: [Icon, DonutChart, IndianNumberPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profile-details.html',
  styleUrl: './profile-details.scss',
})
export class ProfileDetailsSection {
  readonly data = input.required<ProfileDetails>();
  readonly stateName = input('Madhya Pradesh');
  protected readonly erTotal = computed(() => this.data().erSegments.reduce((s, x) => s + x.value, 0));
}
