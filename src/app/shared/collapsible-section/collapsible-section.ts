import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { Icon } from '../icon/icon';

/** Glass accordion used for every dashboard block (Profile / Fund Receipts / Activity / Sanction). */
@Component({
  selector: 'app-collapsible-section',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './collapsible-section.html',
  styleUrl: './collapsible-section.scss',
})
export class CollapsibleSection {
  readonly title = input.required<string>();
  readonly icon = input('pie-chart');
  readonly expanded = model(false);
  protected readonly uid = `sec-${Math.random().toString(36).slice(2, 8)}`;

  protected toggle(): void { this.expanded.update(v => !v); }
}
