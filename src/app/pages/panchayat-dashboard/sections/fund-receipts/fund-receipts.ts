import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FundReceipts } from '../../../../core/models';
import { Icon } from '../../../../shared/icon/icon';
import { TrendChart } from '../../../../shared/trend-chart/trend-chart';

@Component({
  selector: 'app-fund-receipts',
  imports: [Icon, TrendChart],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './fund-receipts.html',
  styleUrl: './fund-receipts.scss',
})
export class FundReceiptsSection {
  readonly data = input.required<FundReceipts>();
}
